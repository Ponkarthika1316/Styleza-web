<?php
require_once __DIR__ . '/db.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['error' => 'Method not allowed']);
    exit;
}

$data = json_decode(file_get_contents('php://input'), true);
$cart_id = (int)($data['cart_id'] ?? 0);
$user_id = (int)($data['user_id'] ?? 0);

if (!$cart_id || !$user_id) {
    http_response_code(400);
    echo json_encode(['error' => 'Cart ID and User ID are required']);
    exit;
}

$conn = getDB();

$stmt = $conn->prepare("DELETE FROM cart WHERE id = ? AND user_id = ?");
$stmt->bind_param("ii", $cart_id, $user_id);

if ($stmt->execute()) {
    echo json_encode(['success' => true, 'message' => 'Item removed from cart']);
} else {
    http_response_code(500);
    echo json_encode(['error' => 'Failed to remove item']);
}
