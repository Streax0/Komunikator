# Baśka Message

> **Baśka Message** is a web-based messaging app built with PHP and MariaDB/MySQL. It currently includes account registration and login, plus an early version of the application interface.

![Baśka Message logo](imgs/logo.png)

---

## Cel i przeznaczenie

Projekt **Baśka Message** został napisany jako projekt na praktykach zawodowych w 2026 roku.  
Projekt ma na celu przećwiczenie poznanych już metod i języków programowania (w tym JavaScript, HTML, CSS, SQL oraz PHP) oraz pogłębianie wiedzy programistycznej z tych języków.

> **Status projektu:** Projekt nie jest w pełni ukończony, ale jego funkcjonalność pozwala na jego podstawowe używanie.

---

## Użyte technologie

<p>
  <img src="https://githubusercontent.com" alt="HTML5" width="40" height="40" />
  <img src="https://githubusercontent.com" alt="CSS3" width="40" height="40" />
  <img src="https://githubusercontent.com" alt="JavaScript" width="40" height="40" />
  <img src="https://githubusercontent.com" alt="PHP 8" width="40" height="40" />
  <img src="https://githubusercontent.com" alt="MySQL" width="40" height="40" />
</p>

* **HTML**
* **JavaScript**
* **PHP 8** (`mysqli`)
* **CSS**
* **SQL**

---

## Funkcje komunikatora

* **Logowanie i rejestracja** — zapisywane do bazy danych
* **Szyfrowanie haseł poprzez Argon2** — sprawiające, że nie da się ich odszyfrować
* **Tworzenie pokoi do rozmów** — między dwoma użytkownikami, bez zapisu historii czatów
* **Komunikacja P2P pomiędzy użytkownikami** — niewymagająca postawienia osobnego serwera
* **Responsywność** — zapewniająca przyjemne przeglądanie na urządzeniach mobilnych
* **Zmiana ustawień** — na razie działający realnie tylko tryb ciemny i zmiana hasła
* **Obsługa utraty połączenia z bazą** — automatyczne przekierowanie na stronę błędu

---

## Struktura projektu

```text
Komunikator/
├── db/
│   ├── db-error.php          # strona błędu połączenia z bazą
│   ├── db.php                # połączenie z bazą danych
│   └── message_database.sql  # struktura bazy danych
├── imgs/
│   ├── bg-dark.jpg           # tło dla trybu ciemnego
│   ├── bg.jpg                # tło dla trybu jasnego
│   ├── favicon.ico           # ikona strony
│   ├── logo.png              # logo aplikacji
│   └── navikona.png          # ikona nawigacji
├── scripts/
│   ├── index.js              # logika strony głównej
│   ├── indexgwent.js         # dodatkowe skrypty strony głównej
│   ├── login.js              # obsługa logowania
│   ├── peer.js               # obsługa połączeń P2P
│   ├── room.js               # logika pokoju rozmów
│   ├── room.php              # backend pokoju rozmów
│   ├── settings.js           # obsługa ustawień
│   ├── shared.js             # wspólne funkcje JS
│   ├── signal.php            # sygnalizacja do połączeń P2P
│   └── theme.js              # obsługa trybu ciemnego/jasnego
├── styles/
│   ├── db-error.css          # style strony błędu bazy
│   ├── gwent.css             # dodatkowe style
│   ├── login.css             # style logowania
│   ├── register.css          # style rejestracji
│   ├── shared.css            # wspólne style
│   ├── style.css             # główne style aplikacji
│   └── ustawienia.css        # style ustawień
├── xampp/                    # pliki konfiguracyjne XAMPP
├── .gitignore
├── index.php                 # strona główna
├── indexgwent.php            # alternatywny widok strony głównej
├── logowanie.php             # strona logowania
├── README.md
├── rejestracja.php           # strona rejestracji
├── settings_save.php         # zapisywanie ustawień
├── settings.php              # strona ustawień
├── wyloguj.php               # wylogowanie użytkownika
└── z_haslo.php               # zmiana hasła
```

> *Opis poszczególnych funkcji (co, jak i dlaczego) znajduje się jako komentarz bezpośrednio w kodzie.*

---

## Wykorzystanie LLM w projekcie

Projekt był rozwijany używając nowoczesnych technologii z użyciem głębokiego uczenia maszynowego (LLM) w celach:
* nawiązania połączenia **P2P** pomiędzy użytkownikami
* **zapisu pokoi**

### Ważne zaznaczenie

Rzeczy, które zostały wykonane przez LLM, wykraczają bardzo za podstawę programową oraz zakres kwalifikacji **INF.03**, jednakże kod, który został napisany w ten sposób, został dokładnie przeanalizowany w celu zrozumienia, co i dlaczego tak działa.

---

## Licencja

Projekt jest udostępniany na zasadach **open-source**, ale **nie można go używać do celów komercyjnych**.  
Kod można przeglądać, pobierać i modyfikować wyłącznie w celach prywatnych oraz edukacyjnych (z zachowaniem informacji o autorach).

---

## Autorzy projektu

| Autor | Zakres prac |
| :--- | :--- |
| <img src="https://githubusercontent.com" width="18" height="18" /> **Streax0** | HTML, CSS, JS, PHP, SQL |
| <img src="https://githubusercontent.com" width="18" height="18" /> **luqiszkola-lang** | HTML, CSS, JS, PHP |
| <img src="https://githubusercontent.com" width="18" height="18" /> **qtc-source** | HTML, CSS (projektowanie większości `@media`), grafiki |
