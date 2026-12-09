<!-- kod zrobiony przez piotrucia  -->
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Gwent</title>
<link rel="stylesheet" href="styles/gwent.css">
<link rel="icon" type="image/x-icon" href="./imgs/favicon.ico">
</head>
<body>
<div id="app"></div>

<button id="dbconnect">Wróć do łącza z bazą danych</button>
</body>
<script src="scripts/indexgwent.js"></script>
<script>
    document.getElementById("dbconnect").addEventListener('click', () => {
        window.location.replace("./logowanie.php");
    });
</script>
</html>
