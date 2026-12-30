// Examples that the PHP tools offer.
export const MYSQLI = `<?php
$conn = mysqli_connect("localhost", "root", "", "college");

mysqli_query($conn, "CREATE TABLE IF NOT EXISTS student (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(50) NOT NULL,
    marks INT
)");

if ($_SERVER["REQUEST_METHOD"] === "POST") {
    $stmt = mysqli_prepare($conn, "INSERT INTO student (name, marks) VALUES (?, ?)");
    mysqli_stmt_bind_param($stmt, "si", $_POST["name"], $_POST["marks"]);
    mysqli_stmt_execute($stmt);
    header("Location: " . $_SERVER["PHP_SELF"]);
    exit;
}

$result = mysqli_query($conn, "SELECT * FROM student ORDER BY marks DESC");
?>
<!DOCTYPE html>
<html>
<head>
    <title>Students</title>
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <style>
        body { font-family: sans-serif; margin: 1rem; }
        table { border-collapse: collapse; width: 100%; }
        td, th { border: 1px solid #bbb; padding: .5rem; text-align: left; }
        input, button { font: inherit; padding: .5rem; margin: .3rem 0; }
    </style>
</head>
<body>
    <h1>Students</h1>
    <form method="post">
        <input name="name" placeholder="Name" required>
        <input name="marks" type="number" min="0" max="100" placeholder="Marks" required>
        <button>Add</button>
    </form>
    <table>
        <tr><th>No.</th><th>Name</th><th>Marks</th></tr>
        <?php while ($row = mysqli_fetch_assoc($result)): ?>
            <tr>
                <td><?= $row["id"] ?></td>
                <td><?= htmlspecialchars($row["name"]) ?></td>
                <td><?= $row["marks"] ?></td>
            </tr>
        <?php endwhile; ?>
    </table>
</body>
</html>
`;
