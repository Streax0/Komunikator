<?php
header("Content-Type: application/json; charset=utf-8");

if (session_status() === PHP_SESSION_NONE) {
    session_start(); //jesli nie ma sesji uzytkownika, to ja stratuje
}

function roomResponse($status, $data)
{
    http_response_code($status);
    echo json_encode($data);
    exit;
}

function roomSignalCursor($conn, $roomId, $userId)   
{
    $stmt = $conn->prepare(
        "SELECT COALESCE(MAX(id), 0) AS signal_cursor
        FROM sygnaly_p2p WHERE pokoj_id = ? AND odbiorca_id = ?" //Zapytanie do bazy danych 
    );
    $stmt->bind_param("ii", $roomId, $userId);
    $stmt->execute(); //wykonanie zapytania
    $cursor = (int) $stmt->get_result()->fetch_assoc()["signal_cursor"];
    $stmt->close(); //zamkniecie polaczenia z baza danych

    return $cursor;
}

if (!isset($_SESSION["user_id"])) {
    roomResponse(401, ["error" => "Musisz być zalogowany."]); //jesli nie ma user_id w obecnej sesji, wywali bląd
}

$room = json_decode(file_get_contents("php://input"), true);
$action = is_array($room) ? ($room["action"] ?? "") : "";
$code = is_array($room) ? ($room["code"] ?? "") : "";
$settings = is_array($room) && is_array($room["settings"] ?? null) ? $room["settings"] : [];

if (!is_string($action) || !in_array($action, ["create", "join", "list", "open"], true)) {
    roomResponse(400, ["error" => "Nieprawidłowa akcja."]); //jesli akcja nie jest zdefiniowana w liscie, wywali error
}

$roomId = filter_var(
    is_array($room) ? ($room["room_id"] ?? null) : null,
    FILTER_VALIDATE_INT
);

if (in_array($action, ["create", "join"], true)) {
    if (!is_string($code)) {
        roomResponse(400, ["error" => "Nieprawidłowy kod pokoju."]);
    }

    $code = strtoupper(trim($code));
    if (!preg_match('/^[A-Z0-9]{8}$/', $code)) {
        roomResponse(400, ["error" => "Kod pokoju musi mieć 8 znaków."]);
    }
}

if ($action === "open" && ($roomId === false || $roomId < 1)) {
    roomResponse(400, ["error" => "Nieprawidłowy identyfikator pokoju."]);
}

if ($action === "create") {
    $name = trim(is_string($settings["name"] ?? null) ? $settings["name"] : "");
    $expirationHours = filter_var(
        $settings["expiration_hours"] ?? null,
        FILTER_VALIDATE_INT
    );

    if ($name === "" || preg_match('/\A.{1,100}\z/us', $name) !== 1
        || $expirationHours === false || $expirationHours < 1 || $expirationHours > 720) {
        roomResponse(400, ["error" => "Nieprawidłowa nazwa lub czas ważności pokoju."]);
    }

    $expiresAt = gmdate("Y-m-d H:i:s", time() + ($expirationHours * 3600));
}

require_once __DIR__ . "/../db/db.php"; //wymaga polaczenie z baza danych, ktore jest zdefiniowane w pliku db.php

$userId = (int) $_SESSION["user_id"];
$transactionStarted = false;

try {
    if ($action === "list") {
        $stmt = $conn->prepare(
            "SELECT p.id, p.kod, p.nazwa, p.wygasa, u.rola
            FROM pokoje p
            INNER JOIN uczestnicy_pokoju u ON u.pokoj_id = p.id
            WHERE u.uzytkownik_id = ?
                AND (p.wygasa IS NULL OR p.wygasa > UTC_TIMESTAMP())
            ORDER BY p.utworzono DESC"
        );
        $stmt->bind_param("i", $userId);
        $stmt->execute();
        $result = $stmt->get_result();
        $rooms = [];

        while ($row = $result->fetch_assoc()) {
            $rooms[] = [
                "room_id" => (int) $row["id"],
                "code" => $row["kod"],
                "name" => $row["nazwa"],
                "expires_at" => $row["wygasa"],
                "role" => $row["rola"]
            ];
        }

        $stmt->close();
        roomResponse(200, ["success" => true, "rooms" => $rooms]);
    }

    if ($action === "open") {
        $stmt = $conn->prepare(
            "SELECT p.id, p.kod, p.nazwa, p.wygasa, u.rola
            FROM pokoje p
            INNER JOIN uczestnicy_pokoju u ON u.pokoj_id = p.id
            WHERE p.id = ? AND u.uzytkownik_id = ?
                AND (p.wygasa IS NULL OR p.wygasa > UTC_TIMESTAMP())"
        );
        $stmt->bind_param("ii", $roomId, $userId);
        $stmt->execute();
        $roomData = $stmt->get_result()->fetch_assoc();
        $stmt->close();

        if (!$roomData) {
            roomResponse(404, ["error" => "Pokój nie istnieje, wygasł lub nie masz do niego dostępu."]);
        }

        $stmt = $conn->prepare(
            "SELECT uzytkownik_id FROM uczestnicy_pokoju
            WHERE pokoj_id = ? AND uzytkownik_id <> ? LIMIT 1"
        );
        $stmt->bind_param("ii", $roomId, $userId);
        $stmt->execute();
        $peer = $stmt->get_result()->fetch_assoc();
        $stmt->close();
        $signalCursor = roomSignalCursor($conn, $roomId, $userId);

        roomResponse(200, [
            "success" => true,
            "room_id" => (int) $roomData["id"],
            "code" => $roomData["kod"],
            "name" => $roomData["nazwa"],
            "expires_at" => $roomData["wygasa"],
            "role" => $roomData["rola"],
            "peer_id" => $peer ? (int) $peer["uzytkownik_id"] : null,
            "signal_cursor" => $signalCursor
        ]);
    }

    $conn->begin_transaction();
    $transactionStarted = true;

    if ($action === "create") {
        $stmt = $conn->prepare(
            "INSERT INTO pokoje (kod, utworzyl_id, nazwa, wygasa) VALUES (?, ?, ?, ?)"
        );
        $stmt->bind_param("siss", $code, $userId, $name, $expiresAt);
        $stmt->execute();
        $roomId = (int) $conn->insert_id;
        $stmt->close();

        $member = $conn->prepare(
            "INSERT INTO uczestnicy_pokoju (pokoj_id, uzytkownik_id, rola) VALUES (?, ?, 'host')"
        );
        $member->bind_param("ii", $roomId, $userId);
        $member->execute();
        $member->close();

        $signalCursor = roomSignalCursor($conn, $roomId, $userId);
        $conn->commit();
        roomResponse(201, [
            "success" => true,
            "room_id" => $roomId,
            "code" => $code,
            "name" => $name,
            "expires_at" => $expiresAt,
            "role" => "host",
            "peer_id" => null,
            "signal_cursor" => $signalCursor
        ]);
    }

    $stmt = $conn->prepare(
        "SELECT id, utworzyl_id, nazwa, wygasa,
            (wygasa IS NOT NULL AND wygasa <= UTC_TIMESTAMP()) AS wygasl
        FROM pokoje WHERE kod = ? FOR UPDATE"
    );
    $stmt->bind_param("s", $code);
    $stmt->execute();
    $roomData = $stmt->get_result()->fetch_assoc();
    $stmt->close();

    if (!$roomData) {
        $conn->rollback();
        $transactionStarted = false;
        roomResponse(404, ["error" => "Nie znaleziono pokoju."]);
    }

    if ((int) $roomData["wygasl"] === 1) {
        $conn->rollback();
        $transactionStarted = false;
        roomResponse(410, ["error" => "Pokój wygasł."]);
    }

    $roomId = (int) $roomData["id"];
    $hostId = (int) $roomData["utworzyl_id"];

    if ($hostId === $userId) {
        $conn->rollback();
        $transactionStarted = false;
        roomResponse(400, ["error" => "Nie możesz dołączyć do własnego pokoju."]);
    }

    $stmt = $conn->prepare(
        "SELECT uzytkownik_id FROM uczestnicy_pokoju WHERE pokoj_id = ? AND rola = 'guest' FOR UPDATE"
    );
    $stmt->bind_param("i", $roomId);
    $stmt->execute();
    $guest = $stmt->get_result()->fetch_assoc();
    $stmt->close();

    if ($guest && (int) $guest["uzytkownik_id"] !== $userId) {
        $conn->rollback();
        $transactionStarted = false;
        roomResponse(409, ["error" => "Pokój jest już zajęty."]);
    }

    if (!$guest) {
        $member = $conn->prepare(
            "INSERT INTO uczestnicy_pokoju (pokoj_id, uzytkownik_id, rola) VALUES (?, ?, 'guest')"
        );
        $member->bind_param("ii", $roomId, $userId);
        $member->execute();
        $member->close();
    }

    $signalCursor = roomSignalCursor($conn, $roomId, $userId);
    $conn->commit();
    roomResponse(200, [
        "success" => true,
        "room_id" => $roomId,
        "code" => $code,
        "name" => $roomData["nazwa"],
        "expires_at" => $roomData["wygasa"],
        "role" => "guest",
        "peer_id" => $hostId,
        "signal_cursor" => $signalCursor
    ]);
} catch (mysqli_sql_exception $exception) {
    if ($transactionStarted) {
        $conn->rollback();
    }

    error_log("Nie udało się obsłużyć pokoju: " . $exception->getMessage());
    if ($exception->getCode() === 1062) {
        roomResponse(409, ["error" => "Nie udało się utworzyć unikalnego pokoju. Spróbuj ponownie."]);
    }

    roomResponse(500, ["error" => "Nie udało się obsłużyć pokoju."]);
}
