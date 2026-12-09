let activeP2PCleanup = null; 

window.startP2PChat = function(room) {
    if (activeP2PCleanup) {
        activeP2PCleanup();
    }

    const status = document.getElementById('p2p-status');
    const messages = document.getElementById('p2p-messages');
    const form = document.getElementById('p2p-chat-form');
    const messageInput = document.getElementById('p2p-message');
    const roomId = Number(room.room_id);
    let peerId = room.peer_id ? Number(room.peer_id) : null;
    let lastSignalId = Number(room.signal_cursor) || 0;
    let polling = false;
    let closed = false;
    let dataChannel = null;
    const pendingCandidates = [];
    //ustalanie zmiennych




    if (!window.RTCPeerConnection) {
        status.textContent = 'Ta przeglądarka nie obsługuje WebRTC.';
        return;
    }

    const peerConnection = new RTCPeerConnection({
        iceServers: [{ urls: 'stun:stun.l.google.com:19302' }]
    });
    let submitHandler = null;

    function cleanup() { //wyczyszczenie polaczenia, jesli zamkniete
        if (closed) {
            return;
        }

        closed = true;
        peerConnection.close();
        if (submitHandler) {
            form.removeEventListener('submit', submitHandler);
        }
        if (activeP2PCleanup === cleanup) {
            activeP2PCleanup = null;
        }
    }

    activeP2PCleanup = cleanup;
    window.addEventListener('pagehide', cleanup, { once: true });
 //funkcja pokazujaca status polaczenia
    function showStatus(text) {
        status.textContent = text;
    }

    function showError(error) {
        if (closed) {
            return;
        }

        showStatus('Błąd połączenia. Odśwież stronę i spróbuj ponownie.');
    }

    function addMessage(text, sender) { //dodaje opcje wysylania wiadomosci, uzytkownikowi pojawia sie to jako lista
        const message = document.createElement('li');
        message.textContent = sender + ': ' + text;
        messages.appendChild(message);
        messages.scrollTop = messages.scrollHeight;
    }

    function setupDataChannel(channel) { //przygotowanie polaczenia
        dataChannel = channel;
        dataChannel.onopen = function() {
            showStatus('Połączono bezpośrednio.');
        };
        dataChannel.onclose = function() {
            showStatus('Połączenie zostało zamknięte.');
        };
        dataChannel.onmessage = function(event) {
            if (typeof event.data === 'string') {
                addMessage(event.data, 'Rozmówca');
            }
        };
    }

    async function sendSignal(type, payload) { //sprawdza, czy drugi uzytkownik realnie utworzyl pokoj 
        if (!peerId) {
            throw new Error('Nie znaleziono drugiego uczestnika pokoju.'); //sztuczne zrobienie nowego bledu, ktorego nie ma domyslnie w js
        }

        const response = await fetch('scripts/signal.php', { //odwolanie do innego skryptu, przekazujac mu jednoczesnie dane
            method: 'POST',
            body: JSON.stringify({
                action: 'send',
                room_id: roomId,
                recipient_id: peerId,
                type: type,
                payload: payload
            }),
            headers: {
                'Content-Type': 'application/json'
            }
        });
        const data = await response.json();
        if (!response.ok) {
            throw new Error(data.error || 'Nie udało się wysłać sygnału.');
        }
    }

    async function addPendingCandidates() { //przetwarza polaczenia jeden po jednym, metoda FIFO
        while (pendingCandidates.length > 0) {
            const candidate = pendingCandidates.shift();
            await peerConnection.addIceCandidate(new RTCIceCandidate(candidate));
        }
    }

    async function receiveSignal(signal) { // odbiera i przetwarza sygnaly przychodzace od drugiego uzytkownika
        if (!peerId) {
            peerId = Number(signal.sender_id); // zapamietuje ID rozmowcy, jesli jeszcze go nie znalismy
        }

        if (signal.type === 'offer' && room.role === 'host') { // jesli jestesmy hostem i przyszlo zaproszenie (offer)
            await peerConnection.setRemoteDescription(new RTCSessionDescription(signal.payload)); // zapisuje dane polaczenia od goscia
            await addPendingCandidates(); // przetwarza kolejke adresow sieciowych, ktore przyszly wczesniej
            const answer = await peerConnection.createAnswer(); // tworzy odpowiedz na zaproszenie
            await peerConnection.setLocalDescription(answer); // zapisuje nasza odpowiedz jako nasze lokalne ustawienia
            await sendSignal('answer', { // wysyla odpowiedz z powrotem do goscia przez serwer PHP
                type: peerConnection.localDescription.type,
                sdp: peerConnection.localDescription.sdp
            });
        } else if (signal.type === 'answer' && room.role === 'guest') { // jesli jestesmy gosciem i dostalismy odpowiedz od hosta
            await peerConnection.setRemoteDescription(new RTCSessionDescription(signal.payload)); // zapisuje dane polaczenia od hosta
            await addPendingCandidates(); // przetwarza kolejke adresow sieciowych z poczekalni
        } else if (signal.type === 'ice') { // jesli przyszedl konkretny adres sieciowy (kandydat ICE) do polaczenia
            if (peerConnection.remoteDescription) {
                await peerConnection.addIceCandidate(new RTCIceCandidate(signal.payload)); // dodaje adres od razu, jesli polaczenie jest juz gotowe
            } else {
                pendingCandidates.push(signal.payload); // wrzuca adres do poczekalni (kolejki), bo polaczenie nie jest jeszcze gotowe
            }
        }
    }

    async function pollSignals() { // co chwile odpytuje serwer PHP, czy nie ma nowych wiadomosci technicznych (sygnalow)
        if (polling || closed) {
            return; // nie pyta serwera, jesli poprzednie pytanie jeszcze trwa albo czat jest zamkniety
        }

        polling = true; // blokuje nakladanie sie zapytan na siebie
        try {
            const response = await fetch('scripts/signal.php', { // wysyla zapytanie o nowe sygnaly po ostatnim znanym ID
                method: 'POST',
                body: JSON.stringify({
                    action: 'poll',
                    room_id: roomId,
                    after_id: lastSignalId
                }),
                headers: {
                    'Content-Type': 'application/json'
                }
            });
            const data = await response.json(); // zamienia odpowiedz z PHP na obiekt JS
            if (!response.ok) {
                throw new Error(data.error || 'Nie udało się pobrać sygnałów.'); // rzuca blad, jesli serwer zwrocil problem
            }

            if (closed) {
                return; // przerywa, jesli uzytkownik zamknal pokoj w trakcie pobierania danych
            }

            for (const signal of data.signals) { // przechodzi po kolei przez wszystkie nowe sygnaly z serwera
                if (closed) {
                    break;
                }
                lastSignalId = signal.id; // aktualizuje numer ostatniego odebranego sygnalu, zeby nie pobrac go drugi raz
                await receiveSignal(signal); // przekazuje sygnal do funkcji obslugujacej
            }
        } catch (error) {
            if (!closed) {
                showError(error); // pokazuje uzytkownikowi komunikat o bledzie polaczenia
            }
        } finally {
            polling = false; // zdejmuje blokade zapytan
            if (!closed) {
                window.setTimeout(pollSignals, 700); // uruchamia ta sama funkcje ponownie za 0.7 sekundy (petla)
            }
        }
    }

    peerConnection.onicecandidate = function(event) { // uruchamia sie automatycznie, gdy przegladarka znajdzie nasza sciezke sieciowa (IP/port)
        if (!closed && event.candidate) {
            sendSignal('ice', event.candidate.toJSON()).catch(showError); // wysyla ten adres sieciowy do rozmowcy przez PHP
        }
    };

    peerConnection.ondatachannel = function(event) { // uruchamia sie u hosta, gdy gosc otworzy kanal do przesylania tekstu
        setupDataChannel(event.channel); // podpina odebrany kanal pod funkcje obslugujaca wiadomosci
    };

    peerConnection.onconnectionstatechange = function() { // pilnuje na biezaco stanu polaczenia P2P
        if (peerConnection.connectionState === 'failed') {
            showStatus('Nie udało się zestawić połączenia. Ta sieć może wymagać serwera TURN.'); // informuje o blokadzie sieci (np. firewall/NAT)
        } else if (peerConnection.connectionState === 'disconnected') {
            showStatus('Połączenie zostało przerwane.'); // informuje, gdy druga osoba straci internet lub zamknie karte
        }
    };

    submitHandler = function(event) { // obsluguje klikniecie przycisku "Wyslij" lub wcisniecie Enter w formularzu
        event.preventDefault(); // blokuje domyslne przeladowanie strony przez formularz HTML
        const text = messageInput.value.trim(); // pobiera wpisany tekst i ucina zbedne spacje na poczatku i koncu
        if (!text || !dataChannel || dataChannel.readyState !== 'open') {
            return; // nie wysyla, jesli pole jest puste albo kanal czatu nie jest jeszcze otwarty
        }

        dataChannel.send(text); // wysyla wiadomosc bezposrednio do rozmowcy (z pominieciem serwera PHP!)
        addMessage(text, 'Ty'); // dopisuje wyslana wiadomosc do listy na naszym ekranie
        messageInput.value = ''; // czysci pole tekstowe po wyslaniu
        messageInput.focus(); // ustawia kursor z powrotem w polu tekstowym
    };
    form.addEventListener('submit', submitHandler); // podpina powyzsza obsluge pod formularz czatu

    async function createOffer() { // funkcja dla goscia: tworzy kanal czatu i inicjuje polaczenie
        dataChannel = peerConnection.createDataChannel('wiadomosci'); // zaklada kanal o nazwie 'wiadomosci' do przesylania tekstu
        setupDataChannel(dataChannel); // konfiguruje zdarzenia (otwarcie, zamkniecie, odbior wiadomosci) dla tego kanalu
        const offer = await peerConnection.createOffer(); // generuje zaproszenie (oferte polaczenia WebRTC)
        await peerConnection.setLocalDescription(offer); // zapisuje oferte jako nasze lokalne ustawienia
        await sendSignal('offer', { // wysyla oferte do hosta przez skrypt PHP
            type: peerConnection.localDescription.type,
            sdp: peerConnection.localDescription.sdp
        });
        showStatus('Wysyłanie zaproszenia do połączenia...'); // zmienia status na ekranie
    }

    if (room.role === 'guest') { // sprawdza, jaka role ma aktualny uzytkownik w pokoju
        createOffer().catch(function(error) { // jesli jest gosciem, to on zaczyna rozmowe i wysyla zaproszenie
            if (!closed) {
                showError(error);
            }
        });
    } else {
        showStatus('Czekam na połączenie drugiej osoby...'); // jesli jest hostem, to po prostu czeka na ruch goscia
    }

    pollSignals(); // uruchamia po raz pierwszy sprawdzanie nowych sygnalow z serwera (startuje petle)
};
