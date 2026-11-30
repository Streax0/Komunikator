
const blokhasla = document.getElementById('password');
const pokazStatus = document.getElementById('ukryjpokaz').addEventListener('click', () => {
    if (blokhasla.type === 'password') {
        blokhasla.type = 'text';
    } else {
        blokhasla.type = 'password';
    }
});
