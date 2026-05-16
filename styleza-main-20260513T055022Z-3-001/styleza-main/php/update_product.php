<?php
require_once __DIR__ . '/db.php';

$data = json_decode(file_get_contents('php://input'), true);
$product_id = (int)($data['product_id'] ?? 0);
$name = trim($data['name'] ?? '');
$price = $data['price'] ?? null;
$image = trim($data['image'] ?? '');
$sizes = trim($data['sizes'] ?? '');

if (!$product_id || !$name || $price === null || !is_numeric($price)) {
    echo json_encode(['success' => false, 'error' => 'Invalid product, name, or price']);
    exit;
}

$price = number_format((float)$price, 2, '.', '');
$conn = getDB();
$stmt = $conn->prepare("UPDATE products SET name = ?, price = ?, image = ?, sizes = ? WHERE id = ?");
if (!$stmt) {
    echo json_encode(['success' => false, 'error' => 'Database error']);
    exit;
}
$stmt->bind_param('sdssi', $name, $price, $image, $sizes, $product_id);
$success = $stmt->execute();

if ($success) {
    echo json_encode(['success' => true]);
} else {
    echo json_encode(['success' => false, 'error' => 'Unable to update product']);
}
