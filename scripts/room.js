
const roomSettings = document.querySelector('.ustawienia-pokoju');
const roomNameInput = document.getElementById('room-name');
const roomExpirationInput = document.getElementById('room-expiration');
const saveRoomSettingsBtn = document.getElementById('save-room-settings');
let activeRoomStatus = document.querySelector('.room-status');
const savedRoomsLists = document.querySelectorAll('.saved-rooms-list');
const savedRoomsStatuses = document.querySelectorAll('.saved-rooms-status');

document.querySelectorAll('.room-controls').forEach((controls) => { //pobiera wszystkie potrzebne przyciski 
    const createRoomBtn = controls.querySelector('.create-room-btn');
    const joinRoomBtn = controls.querySelector('.join-room-btn');
    const roomCodeInput = controls.querySelector('.room-code-input');
    const roomStatus = controls.querySelector('.room-status');

    createRoomBtn.addEventListener('click', function() { //dodaje nasluchiwanie na przycisku, odpala funckj oraz odpowienie rzeczy
        activeRoomStatus = roomStatus;
        roomSettings.style.display = 'block';
        roomStatus.style.display = 'block';
        roomStatus.textContent = 'Ustaw nazwę i czas ważności, a następnie zapisz.';
    });

    joinRoomBtn.addEventListener('click', async function() { //nasluchiwanie na przycisku, odpala asynchroniczna, oraz sprawdza czy kod jest prawidlowy 
        roomStatus.style.display = 'block';
        const roomCode = roomCodeInput.value.trim().toUpperCase();
        if (!/^[A-Z0-9]{8}$/.test(roomCode)) {
            roomStatus.textContent = 'Nieprawidłowy kod pokoju. Kod powinien mieć 8 znaków.';
            return;
        }

        const data = await koddophp('join', roomCode); //sprawdzanie czy pomyslnie zapisano dane w bazie, wtedy przekierowuje do innej funkcji, oraz zapisuje pokoj 
        roomStatus.style.display = 'block';
        if (data && data.success) {
            wyswietlPokoj(data);
            roomStatus.textContent = 'Dołączono do pokoju. Łączenie...';
            loadSavedRooms();
        } else {
            roomStatus.textContent = 'Nie udało się dołączyć do pokoju.';
        }
    });
});

saveRoomSettingsBtn.addEventListener('click', async function() { //funkcja zapisujaca ustawienia pokoju 
    const name = roomNameInput.value.trim(); //usuwa znaki biale, pobiera wartosc z roomNameInput
    const expirationHours = Number(roomExpirationInput.value);  

    if (!name || name.length > 16 || !Number.isInteger(expirationHours) //validacja ustawien
        || expirationHours < 1 || expirationHours > 720) {
        activeRoomStatus.textContent = 'Podaj nazwę (maks. 16 znaków) i czas od 1 do 720 godzin.';
        activeRoomStatus.style.display = 'block';
        return;
    }

    saveRoomSettingsBtn.disabled = true; //wylacza przycisk
    activeRoomStatus.textContent = 'Tworzenie pokoju...';

    const data = await koddophp('create', generateRoomCode(), { //uzywajac funckji do wysylania danych, wysylamy kod z akcja create
        name: name,
        expiration_hours: expirationHours
    });

    saveRoomSettingsBtn.disabled = false; //odblokowanie przycisku 
    if (data && data.success) {
        roomSettings.style.display = 'none';
        wyswietlPokoj(data); //przekierowanie do innej funkcji 
        activeRoomStatus.textContent = 'Pokój utworzony. Czekam na drugą osobę.';
        loadSavedRooms();
    } else {
        activeRoomStatus.textContent = 'Nie udało się utworzyć pokoju.';
    }
});

function wyswietlPokoj(data) { //wyswietla pokoj 
    document.getElementById('main-content').classList.add('room-open'); //dodaje klase room-open
    document.querySelector("main > p").style.display = "none"; //dla p ktore jest bezposredfnim dzieckiem maina, wylacza go
    roomSettings.style.display = 'none';
    document.getElementById('room-title').textContent = data.name || 'Pokój'; //jesli data.name jest puste, wyswietla nazwe pokoj 
    document.getElementById('room-code').textContent = data.code; //wyswietla kod
    window.startP2PChat(data); //funckja ktora wlacza P2P chat, z danymi pobranymi w tym skrypcie
}

async function loadSavedRooms() {
    setSavedRoomsStatus('Ładowanie pokoi...');
    const data = await koddophp('list'); //zmienna sie utworzy, dopiero wtedy gdy funckja kod

    if (!data || !data.success) { //jesli nie ma danych lub nie udalo sie ich wyslac, wyswietli blad
        setSavedRoomsStatus('Nie udało się pobrać zapisanych pokoi.');
        return;
    }

    savedRoomsLists.forEach((list) => list.replaceChildren()); //usuwaq stara zawartosc, zapobiega duplikowaniu
    if (data.rooms.length === 0) { //jesli lista jest pusta
        setSavedRoomsStatus('Nie masz jeszcze zapisanych pokoi.');
        return;
    }

    setSavedRoomsStatus(''); // czysci przycisk "Ladowanie Pokoi"
    data.rooms.forEach((room) => { //dla kazdego pokoju, kory zostam pobrany z data.rooms
        savedRoomsLists.forEach((list) => { //dla kazdego elementu z listy 
            list.appendChild(createSavedRoomButton(room)); //tworzy przyciski 
        });
    });
}

function createSavedRoomButton(room) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'saved-room-button';
    button.textContent = room.name;
    button.title = `Kod pokoju: ${room.code}`; //na przycisku pokazuje kod do pokoju 
    button.addEventListener('click', async function() {
        button.disabled = true;
        const openedRoom = await koddophp('open', null, null, room.room_id); //wysyla do bazy ze chce otworzyc pokoj 
        button.disabled = false;
        if (openedRoom && openedRoom.success) {
            wyswietlPokoj(openedRoom);
            activeRoomStatus.textContent = `Otwarto pokój „${openedRoom.name}”.`;
            activeRoomStatus.style.display = 'block';
        } else {
            await loadSavedRooms(); //sprawdza czy istnieja pokoje
            setSavedRoomsStatus('Nie można otworzyć pokoju. Może być wygasły lub niedostępny.');
        }
    });

    return button; //zwraca przycisk
}

function setSavedRoomsStatus(message) {
    savedRoomsStatuses.forEach((status) => {
        status.textContent = message;
    });
}

async function koddophp(akcja, kod = null, ustawienia = null, roomId = null) { //wysylanie zapytanie i kodu do bazy danych
    try {
        const response = await fetch('scripts/room.php', {
            method: 'POST',
            body: JSON.stringify({
                action: akcja,
                code: kod,
                settings: ustawienia,
                room_id: roomId
            }),
            headers: {
                'Content-Type': 'application/json'
            }
        });
        const data = await response.json();
        if (!response.ok) {
            throw new Error(data.error || 'Nie udało się obsłużyć pokoju.');
        }
        return data;
    } catch (error) {
        console.error('Error:', error);
        return null;
    }
}

function generateRoomCode() {
    const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'; //akceptowane znaki 
    const random = new Uint8Array(8); //tworzenie nowej 8 cyfrowej tablicy
    crypto.getRandomValues(random);
    return Array.from(random, (byte) => characters[byte % characters.length]).join('');
}


// kopiowanie kodu
const copyButton = document.getElementById('link-copy');
if (copyButton) { //sprawdzanie czy przycisk istnieje
copyButton.addEventListener('click', () => {
    const roomCode = document.getElementById('room-code');
    if (!roomCode) {
        return;
    }
    navigator.clipboard.writeText(roomCode.textContent).then(() => {
        copyButton.textContent = 'Skopiowano!';
        setTimeout(() => {
            copyButton.textContent = 'Skopiuj Kod';
        }, 4000); //po 4s zmieni content przycisku
        })
    
})
}

loadSavedRooms();
