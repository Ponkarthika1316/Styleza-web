<?php
require_once __DIR__ . '/db.php';

$method = $_SERVER['REQUEST_METHOD'];
$conn = getDB();

if ($method === 'GET') {
    $user_id = (int)($_GET['user_id'] ?? 0);
    if (!$user_id) {
        http_response_code(400);
        echo json_encode(['error' => 'User ID is required']);
        exit;
    }

    $stmt = $conn->prepare("
        SELECT w.id AS wishlist_id, p.id AS product_id, p.name, p.price, p.image
        FROM wishlist w
        JOIN products p ON w.product_id = p.id
        WHERE w.user_id = ?
        ORDER BY w.created_at DESC
    ");
    $stmt->bind_param("i", $user_id);
    $stmt->execute();
    $result = $stmt->get_result();

    $items = [];
    while ($row = $result->fetch_assoc()) {
        $items[] = $row;
    }
    echo json_encode($items);
    exit;
}

if ($method === 'POST') {
    $data = json_decode(file_get_contents('php://input'), true);
    $user_id = (int)($data['user_id'] ?? 0);
    $product_id = (int)($data['product_id'] ?? 0);

    if (!$user_id || !$product_id) {
        http_response_code(400);
        echo json_encode(['error' => 'User ID and Product ID are required']);
        exit;
    }

    $stmt = $conn->prepare("INSERT IGNORE INTO wishlist (user_id, product_id) VALUES (?, ?)");
    $stmt->bind_param("ii", $user_id, $product_id);
    $stmt->execute();

    echo json_encode(['success' => true, 'message' => 'Added to wishlist']);
    exit;
}

if ($method === 'DELETE') {
    $data = json_decode(file_get_contents('php://input'), true);
    $user_id = (int)($data['user_id'] ?? 0);
    $product_id = (int)($data['product_id'] ?? 0);

    if (!$user_id || !$product_id) {
        http_response_code(400);
        echo json_encode(['error' => 'User ID and Product ID are required']);
        exit;
    }

    $stmt = $conn->prepare("DELETE FROM wishlist WHERE user_id = ? AND product_id = ?");
    $stmt->bind_param("ii", $user_id, $product_id);
    $stmt->execute();

    echo json_encode(['success' => true, 'message' => 'Removed from wishlist']);
    exit;
}

http_response_code(405);
echo json_encode(['error' => 'Method not allowed']);
