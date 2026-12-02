
document.querySelectorAll('.room-controls').forEach((controls) => {
    const createRoomBtn = controls.querySelector('.create-room-btn');
    const joinRoomBtn = controls.querySelector('.join-room-btn');
    const roomCodeInput = controls.querySelector('.room-code-input');
    const roomStatus = controls.querySelector('.room-status');

    createRoomBtn.addEventListener('click', async function() {
        const roomCode = generateRoomCode();
        const data = await koddophp('create', roomCode);
        roomStatus.style.display = 'block';

        if (data && data.success) {
            wyswietlPokoj(data);
            roomStatus.textContent = 'Pokój utworzony. Czekam na drugą osobę.';
        } else {
            roomStatus.textContent = 'Nie udało się utworzyć pokoju.';
        }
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
        } else {
            roomStatus.textContent = 'Nie udało się dołączyć do pokoju.';
        }
    });
});

function wyswietlPokoj(data) {
    document.getElementById('main-content').classList.add('room-open');
    document.querySelector("main > p").style.display = "none";
    document.getElementById('room-code').textContent = data.code;
    window.startP2PChat(data);
}

async function koddophp(akcja, kod) {
    try {
        const response = await fetch('scripts/room.php', {
            method: 'POST',
            body: JSON.stringify({ action: akcja, code: kod }),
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
