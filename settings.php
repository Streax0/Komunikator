<?php
require_once './db/db.php';
if (session_status() === PHP_SESSION_NONE) {
    session_start(); //obsluga sesji uzytkownika
}

if (!isset($_SESSION['user_id'])) {
    header("Location: logowanie.php"); //przeniesienie na strone logowania
    exit;
}

if (empty($_SESSION['settings_csrf'])) {
    $_SESSION['settings_csrf'] = bin2hex(random_bytes(32)); //generowanie tokenu CSRF
}

$settings = [
    'aktywnosc' => 'online',
    'motyw' => 0,
    'powiadomienia' => 1,
];

$stmt = $conn->prepare(
    "SELECT aktywnosc, motyw, powiadomienia FROM ustawienia WHERE id_uzytkownika = ?"
);
$stmt->bind_param("i", $_SESSION['user_id']);
$stmt->execute();
$savedSettings = $stmt->get_result()->fetch_assoc();
$stmt->close();

if ($savedSettings) {
    if ($savedSettings['aktywnosc'] !== null) {
        $settings['aktywnosc'] = $savedSettings['aktywnosc'];
    }
    if ($savedSettings['motyw'] !== null) {
        $settings['motyw'] = (int) $savedSettings['motyw'];
    }
    if ($savedSettings['powiadomienia'] !== null) {
        $settings['powiadomienia'] = (int) $savedSettings['powiadomienia'];
    }
}
?>


<!DOCTYPE html>
<html lang="pl">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Message</title>
    <meta name="description" content="Komunikator na praktyki; Damian , Wujek Luki i Piotruc">
    <meta name="csrf-token" content="<?= htmlspecialchars($_SESSION['settings_csrf'], ENT_QUOTES, 'UTF-8') ?>">
    <link rel="stylesheet" href="styles/shared.css">
    <link rel="stylesheet" href="styles/ustawienia.css">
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
        <div id="menu">
            <p>Ustawienia MENU</p>
        </div>
        <ul>
            <li><button class="menub" >Ustawienia konta</button></li>
            <li><button class="menub" >Ustawienia prywatności</button></li>
            <li><button class="menub" >Ustawienia powiadomień</button></li>
            <li><button class="menub" >Ustawienia wyglądu</button></li>

        </ul>
    </section>
     <section id="side">
        <button id="sidebutton">↷</button> 
        <div id="side-content">
            <p>Side Panel</p>
            <div class="menuside">
            <ul>
                <li><button class="menub" >Ustawienia konta</button></li>
                <li><button class="menub" >Ustawienia prywatności</button></li>
                <li><button class="menub" >Ustawienia powiadomień</button></li>
                <li><button class="menub" >Ustawienia wyglądu</button></li>
            </ul>
            </div>
        </div>
        
    </section>
    <main>
    <section class='ekrany' id="ekran1">
        <div>
            <h1>Ustawienia Konta</h1>
        </div>
        <form id="password-form">
            <p>Zmień hasło</p>
            <p>Stare hasło: <input type="password" name="oldpassword" id="oldpassword" required><br></p>
            <p>Nowe hasło: <input type="password" name="newpassword" id="newpassword" minlength="8" required><br></p>
            <p>Potwierdź nowe hasło: <input type="password" name="confirmnewpassword" id="confirmnewpassword" minlength="8" required><br></p>
            <button type="submit">Zmień hasło</button>
            <p class="settings-status" role="status"></p>
        </form>
    </section>
        <section class='ekrany' id="ekran2">
            <div>
            <h1>Ustawienia Prywatności</h1>
        </div>
        <form data-settings-form="aktywnosc">
            <p>Ustawienia aktywności</p>
            <label><input type="radio" name="activity" value="online">Online</label><br>
            <label><input type="radio" name="activity" value="zaraz_wracam">Zaraz wracam</label><br>
            <label><input type="radio" name="activity" value="nie_przeszkadzac">Nie przeszkadzać</label><br>
            <label><input type="radio" name="activity" value="offline">Offline</label><br>
            <label><input type="radio" name="activity" value="prywatne">Prywatne</label><br>
            <button type="submit">Zapisz</button>
            <p class="settings-status" role="status"></p>
        </form>
    </section>
    <section class='ekrany' id="ekran3">
        <div>
            <h1>Ustawienia Powiadomień</h1>
        </div>
        <form data-settings-form="powiadomienia">
            <p>Ustawienia powiadomień</p>
            <label><input type="radio" name="notifications" value="1">Powiadomienia włączone</label><br>
            <label><input type="radio" name="notifications" value="0">Powiadomienia wyłączone</label><br>
            <button type="submit">Zapisz</button>
            <p class="settings-status" role="status"></p>
        </form>
    </section>
    <section class='ekrany' id="ekran4">
        <div>
            <h1>Ustawienia Wyglądu</h1>
        </div>
        <form data-settings-form="motyw">
            <p>Ustawienia wyglądu</p>
            <label><input type="radio" name="appearance" value="0">Motyw jasny</label><br>
            <label><input type="radio" name="appearance" value="1">Motyw ciemny</label><br>
            <button type="submit">Zapisz</button>
            <p class="settings-status" role="status"></p>
        </form>
    </section>
    </main>
    <section id="right">
        
    </section>
    <footer>
        <p>BACIATA - twój komuniaktor Contact our support at                         <a href="https://cssetti.pl/download" target="_blank">support.baskamessage.com</a></p>
        <a href="indexgwint.php" target="_blank" class="gwint">content</a>
    </footer>
    <script>
        window.savedSettings = <?= json_encode($settings, JSON_UNESCAPED_UNICODE) ?>;
    </script>
</body>
<script src="scripts/settings.js"></script>
<script src="scripts/shared.js"></script>
</html>