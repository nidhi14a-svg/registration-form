<?php
// Redirect back to the form if this page is opened directly
if ($_SERVER["REQUEST_METHOD"] !== "POST") {
    header("Location: index.php");
    exit;
}

// Read and clean the submitted values
function clean($value) {
    return htmlspecialchars(trim($value ?? ""), ENT_QUOTES, "UTF-8");
}

$name    = clean($_POST["name"]    ?? "");
$email   = clean($_POST["email"]   ?? "");
$phone   = clean($_POST["phone"]   ?? "");
$course  = clean($_POST["course"]  ?? "");
$gender  = clean($_POST["gender"]  ?? "");
$address = clean($_POST["address"] ?? "");

// Server-side check in case JavaScript is disabled
$missing = ($name === "" || $email === "" || $phone === "" ||
            $course === "" || $gender === "" || $address === "");
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Registration Details</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>

    <div class="card output-card">
        <?php if ($missing): ?>
            <h1 style="color:#dc2626;">Incomplete Form</h1>
            <p class="subtitle">Some required fields were empty. Please go back and fill in all fields.</p>
        <?php else: ?>
            <h1>Registration Successful</h1>
            <p class="subtitle">Here are the details you submitted:</p>

            <table class="output-table">
                <tr><th>Name</th>    <td><?php echo $name; ?></td></tr>
                <tr><th>Email</th>   <td><?php echo $email; ?></td></tr>
                <tr><th>Phone</th>   <td><?php echo $phone; ?></td></tr>
                <tr><th>Course</th>  <td><?php echo $course; ?></td></tr>
                <tr><th>Gender</th>  <td><?php echo $gender; ?></td></tr>
                <tr><th>Address</th> <td><?php echo nl2br($address); ?></td></tr>
            </table>
        <?php endif; ?>

        <a href="index.php" class="btn">Back to Form</a>
    </div>

</body>
</html>
