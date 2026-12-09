<?php
require_once './db/db.php'; //wymaganie polaczenia z baza danych
if (session_status() === PHP_SESSION_NONE) {
    session_start();
}

if (!isset($_SESSION['user_id'])) {
    header("Location: logowanie.php");
    exit;
}

$biezace_id = $_SESSION['user_id'];


$stmt = $conn->prepare("SELECT imie, nazwisko FROM uzytkownicy WHERE id = ?");
$stmt->bind_param("i", $biezace_id);
$stmt->execute();

$wynik = $stmt->get_result()->fetch_assoc();
$stmt->close();
?>


<!DOCTYPE html>
<html lang="pl">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Message</title>
    <meta name="description" content="Komunikator na praktyki; Damian , Wujek Luki i Piotruc">
    <link rel="stylesheet" href="styles/shared.css">
    <link rel="stylesheet" href="styles/style.css">
    <link rel="icon" type="image/x-icon" href="./imgs/favicon.ico">
    <script src="scripts/theme.js"></script>
</head>
<body>
    <nav>
        <div class="logo"><a href="index.php"><img src="./imgs/navikona.png" alt=""></a></div>
        <ol>
            <li class="active">
                <a href="index.php">Strona Głowna </a>
            </li>
            <li class="right">
                <label class="switch">
                    <input class="theme-toggle" type="checkbox" aria-label="Włącz motyw ciemny">
                    <span class="slider round"></span>
                </label>
            </li>
            <li class="right">
                <button id="wyloguj"><strong>Wyloguj</strong></button>
            </li>
            <li class="right">
                <a id="settings-link" href="settings.php">&#9881</a>
            </li>
            <li class="right">
                <input type="text" placeholder="⌕ Wyszukaj czat [W budowie]">
            </li>
            <li id="burger" class="right">
                <button class="burger-toggle" type="button" aria-label="Otwórz menu"
                    aria-controls="menu-div" aria-expanded="false">
                    <span></span>
                </button>
            </li>
        </ol>
        <div id="menu-div" aria-hidden="true">
            <a href="index.php">Strona główna</a>
            <a href="settings.php">Ustawienia</a>
            <a href="wyloguj.php">Wyloguj</a>
        </div>
    </nav>
    <div id="bg-div"></div>
    <section id="left">
        <div class="chat">
            <a href=""></a>
            <p id="placeholder">Witaj, <?php echo htmlspecialchars($wynik['imie'], ENT_QUOTES, "UTF-8"); ?> <?php echo htmlspecialchars($wynik['nazwisko'], ENT_QUOTES, "UTF-8"); ?>!</p>
        </div>
        <div class="room-controls">
            <button class="create-room-btn">Utwórz Pokój</button>
            <input type="text" class="room-code-input" placeholder="Wprowadź kod pokoju">
            <button class="join-room-btn">Dołącz do Pokoju</button>
            <p class="room-status"></p>
        </div>
        <section class="saved-rooms">
            <h2>Zapisane pokoje</h2>
            <div class="saved-rooms-list"></div>
            <p class="saved-rooms-status" aria-live="polite"></p>
        </section>
    </section>
    <section id="side">
        <button id="sidebutton">↷</button> 
        <div id="side-content">
        <!-- debug -->
        <p id="side-placeholder">Side Panel</p>
        <!-- debug -->
        <div class="room-controls">
            <button class="create-room-btn">Utwórz Pokój</button>
            <input type="text" class="room-code-input" placeholder="Wprowadź kod pokoju">
            <button class="join-room-btn">Dołącz do Pokoju</button>
            <p class="room-status"></p>
        </div>
        <section class="saved-rooms">
            <h2>Zapisane pokoje</h2>
            <div class="saved-rooms-list"></div>
            <p class="saved-rooms-status" aria-live="polite"></p>
        </section>
        </div>
    </section>
    <main>
        <p id="main-placeholder">Wybierz pokój lub utwórz nowy, aby rozpocząć rozmowę.</p>
        <div class="ustawienia-pokoju">
            <p>Ustawienia pokoju</p>
            <div class="ustawienia-pokoju-content">
                <label for="room-name">Nazwa pokoju:</label>
                <input type="text" id="room-name" maxlength="100" placeholder="Wprowadź nazwę pokoju"> <br>
                <label for="room-expiration">Czas ważności kodu (w godzinach):</label>
                <input type="number" id="room-expiration" min="1" max="720" step="1" placeholder="Wprowadź czas trwania">
                <button id="save-room-settings">Zapisz ustawienia</button>
            </div>
        </div>
        <section id='main-content'>
            <div class="room">
                <h1 id="room-title">Pokój</h1>
                <div>
                    <p>Kod pokoju: <span id="room-code"></span></p>
                    <button id="link-copy">Skopiuj Kod</button>
                </div>
            </div>
            <div>
                <p id="p2p-status">Łączenie...</p>
                <ol id="p2p-messages" aria-live="polite"></ol>
                <form id="p2p-chat-form">
                    <input id="p2p-message" type="text" maxlength="1000" placeholder="Napisz wiadomość" autocomplete="off" required>
                    <button id="p2p-send-btn" type="submit">Wyślij</button>
                </form>
            </div>
        </section>
    </main>
    <section id="right">
        
    </section>
    <footer>
        <p>BACIATA - twój komuniaktor Contact our support at                         <a href="https://cssetti.pl/download" target="_blank">support.baskamessage.com</a></p>
        <a href="indexgwint.php" target="_blank" class="gwint">content</a>
    </footer>
</body>
<script src="scripts/index.js"></script>
<script src="scripts/peer.js"></script>
<script src="scripts/room.js"></script>
<script src="scripts/shared.js"></script>
</html>
