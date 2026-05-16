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
    SELECT o.id, o.total, o.status, o.created_at,
           oi.product_id, oi.quantity, oi.price AS item_price, oi.size,
           p.name, p.image
    FROM orders o
    JOIN order_items oi ON o.id = oi.order_id
    JOIN products p ON oi.product_id = p.id
    WHERE o.user_id = ?
    ORDER BY o.created_at DESC
");
$stmt->bind_param("i", $user_id);
$stmt->execute();
$result = $stmt->get_result();

$orders = [];
while ($row = $result->fetch_assoc()) {
    $order_id = $row['id'];
    if (!isset($orders[$order_id])) {
        $orders[$order_id] = [
            'id' => $order_id,
            'total' => $row['total'],
            'status' => $row['status'],
            'created_at' => $row['created_at'],
            'items' => []
        ];
    }
    $orders[$order_id]['items'][] = [
        'product_id' => $row['product_id'],
        'name' => $row['name'],
        'image' => $row['image'],
        'quantity' => $row['quantity'],
        'price' => $row['item_price'],
        'size' => $row['size']
    ];
}

echo json_encode(array_values($orders));
