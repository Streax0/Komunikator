
const roomSettings = document.querySelector('.ustawienia-pokoju');
const roomNameInput = document.getElementById('room-name');
const roomExpirationInput = document.getElementById('room-expiration');
const saveRoomSettingsBtn = document.getElementById('save-room-settings');
let activeRoomStatus = document.querySelector('.room-status');
const savedRoomsLists = document.querySelectorAll('.saved-rooms-list');
const savedRoomsStatuses = document.querySelectorAll('.saved-rooms-status');

document.querySelectorAll('.room-controls').forEach((controls) => {
    const createRoomBtn = controls.querySelector('.create-room-btn');
    const joinRoomBtn = controls.querySelector('.join-room-btn');
    const roomCodeInput = controls.querySelector('.room-code-input');
    const roomStatus = controls.querySelector('.room-status');

    createRoomBtn.addEventListener('click', function() {
        activeRoomStatus = roomStatus;
        roomSettings.style.display = 'block';
        roomStatus.style.display = 'block';
        roomStatus.textContent = 'Ustaw nazwę i czas ważności, a następnie zapisz.';
    });

    joinRoomBtn.addEventListener('click', async function() {
        roomStatus.style.display = 'block';
        const roomCode = roomCodeInput.value.trim().toUpperCase();
        if (!/^[A-Z0-9]{8}$/.test(roomCode)) {
            roomStatus.textContent = 'Nieprawidłowy kod pokoju. Kod powinien mieć 8 znaków.';
            return;
        }

        const data = await koddophp('join', roomCode);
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

saveRoomSettingsBtn.addEventListener('click', async function() {
    const name = roomNameInput.value.trim();
    const expirationHours = Number(roomExpirationInput.value);

    if (!name || name.length > 100 || !Number.isInteger(expirationHours)
        || expirationHours < 1 || expirationHours > 720) {
        activeRoomStatus.textContent = 'Podaj nazwę (maks. 100 znaków) i czas od 1 do 720 godzin.';
        activeRoomStatus.style.display = 'block';
        return;
    }

    saveRoomSettingsBtn.disabled = true;
    activeRoomStatus.textContent = 'Tworzenie pokoju...';

    const data = await koddophp('create', generateRoomCode(), {
        name: name,
        expiration_hours: expirationHours
    });

    saveRoomSettingsBtn.disabled = false;
    if (data && data.success) {
        roomSettings.style.display = 'none';
        wyswietlPokoj(data);
        activeRoomStatus.textContent = 'Pokój utworzony. Czekam na drugą osobę.';
        loadSavedRooms();
    } else {
        activeRoomStatus.textContent = 'Nie udało się utworzyć pokoju.';
    }
});

function wyswietlPokoj(data) {
    document.getElementById('main-content').classList.add('room-open');
    document.querySelector("main > p").style.display = "none";
    roomSettings.style.display = 'none';
    document.getElementById('room-title').textContent = data.name || 'Pokój';
    document.getElementById('room-code').textContent = data.code;
    window.startP2PChat(data);
}

async function loadSavedRooms() {
    setSavedRoomsStatus('Ładowanie pokoi...');
    const data = await koddophp('list');

    if (!data || !data.success) {
        setSavedRoomsStatus('Nie udało się pobrać zapisanych pokoi.');
        return;
    }

    savedRoomsLists.forEach((list) => list.replaceChildren());
    if (data.rooms.length === 0) {
        setSavedRoomsStatus('Nie masz jeszcze zapisanych pokoi.');
        return;
    }

    setSavedRoomsStatus('');
    data.rooms.forEach((room) => {
        savedRoomsLists.forEach((list) => {
            list.appendChild(createSavedRoomButton(room));
        });
    });
}

function createSavedRoomButton(room) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'saved-room-button';
    button.textContent = room.name;
    button.title = `Kod pokoju: ${room.code}`;
    button.addEventListener('click', async function() {
        button.disabled = true;
        const openedRoom = await koddophp('open', null, null, room.room_id);
        button.disabled = false;
        if (openedRoom && openedRoom.success) {
            wyswietlPokoj(openedRoom);
            activeRoomStatus.textContent = `Otwarto pokój „${openedRoom.name}”.`;
            activeRoomStatus.style.display = 'block';
        } else {
            await loadSavedRooms();
            setSavedRoomsStatus('Nie można otworzyć pokoju. Może być wygasły lub niedostępny.');
        }
    });

    return button;
}

function setSavedRoomsStatus(message) {
    savedRoomsStatuses.forEach((status) => {
        status.textContent = message;
    });
}

async function koddophp(akcja, kod = null, ustawienia = null, roomId = null) {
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
    const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    const random = new Uint8Array(8);
    crypto.getRandomValues(random);
    return Array.from(random, (byte) => characters[byte % characters.length]).join('');
}


const copyButton = document.getElementById('link-copy');
if (copyButton) {
copyButton.addEventListener('click', () => {
    const roomCode = document.getElementById('room-code');
    if (!roomCode) {
        return;
    }
    navigator.clipboard.writeText(roomCode.textContent).then(() => {
        copyButton.textContent = 'Skopiowano!';
        setTimeout(() => {
            copyButton.textContent = 'Skopiuj Kod';
        }, 4000);
        })
    
})
}

loadSavedRooms();
