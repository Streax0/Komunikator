<!DOCTYPE html>
<html lang="pl">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Bląd połączenia z bazą danych</title>
    <link rel="stylesheet" href="./styles/db-error.css">
    <link rel="icon" type="image/x-icon" href="./imgs/favicon.ico">
</head>
<body>
    <main class="login-page">
        <section class="login-card" aria-labelledby="login-title">
            <p id="blad">Strona w Trakcie Budowania</p>
            <blockquote>
                <q id="guote">Wartałoby nadbudować zadanie. Biermy się do roboty! ~ BW</q>
            </blockquote>
            <button id="przycisk">Powrót do wcześniejszej Strony</button>
            <button id='GwentBTN'>Szybka Partyjka w Gwinta ?</button>
        </section>

        <aside class="login-intro" aria-label="Informacje o komunikatorze">
            <div class="intro-content">
                <p class="eyebrow">Komunikator</p>
                <h2>Prywatność<br><strong>BW</strong><br>Klasa</h2>
                <p>Wszystkie ważne rozmowy w jednym, bezpiecznym miejscu.</p>
            </div>
            <div class="intro-icon" aria-hidden="true"></div>
            <span class="intro-decoration decoration-one" aria-hidden="true"></span>
            <span class="intro-decoration decoration-two" aria-hidden="true"></span>
        </aside>
    </main>
    </body>


    <script>
        //Skrypty ktore obsluguja przyciski na stronie
        const naklikniety = document.getElementById("przycisk").addEventListener('click', () => {
            window.location.replace("index.php")
        })
        const klikanie = document.getElementById("GwentBTN").addEventListener('click', () => {
            window.location.replace("../indexgwint.php")
        })

    </script>
    </html>



