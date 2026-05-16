<?php
require_once __DIR__ . '/db.php';

$user_id = (int)($_GET['user_id'] ?? 0);

if (!$user_id) {
    http_response_code(400);
    echo json_encode(['error' => 'User ID is required']);
    exit;
}

$conn = getDB();

$stmt = $conn->prepare("
    SELECT c.id AS cart_id, c.quantity, c.size, p.id AS product_id, p.name, p.price, p.image
    FROM cart c
    JOIN products p ON c.product_id = p.id
    WHERE c.user_id = ?
    ORDER BY c.created_at DESC
");
$stmt->bind_param("i", $user_id);
$stmt->execute();
$result = $stmt->get_result();

$items = [];
$total = 0;
while ($row = $result->fetch_assoc()) {
    $row['total_price'] = (float)$row['price'] * (int)$row['quantity'];
    $total += $row['total_price'];
    $items[] = $row;
}

echo json_encode(['items' => $items, 'total' => $total]);
