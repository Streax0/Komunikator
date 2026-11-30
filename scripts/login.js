// Toggle password visibility
const blokhasla = document.getElementById('password');
const pokazStatus = document.getElementById('ukryjpokaz').addEventListener('click', () => {
    blokhasla.type === 'password' ? blokhasla.type = 'text' : blokhasla.type = 'password';
});
