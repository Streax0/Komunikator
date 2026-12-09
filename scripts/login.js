// Zmiana widocznosci hasla
const blokhasla = document.getElementById('password');
const pokazStatus = document.getElementById('ukryjpokaz').addEventListener('click', () => { //funkcja strzalkowa, wywolana tlyko jesli nacisniety przycisk
    blokhasla.type === 'password' ? blokhasla.type = 'text' : blokhasla.type = 'password'; //jesli blok hasla jest haslem to zmiania na text, jesli nie, to zmienia na haslo 
});
