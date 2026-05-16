<?php
require_once __DIR__ . '/db.php';

$category = $_GET['category'] ?? null;
$search = $_GET['search'] ?? null;
$id = $_GET['id'] ?? null;

$conn = getDB();

if ($id) {
    $stmt = $conn->prepare("SELECT * FROM products WHERE id = ?");
    $stmt->bind_param("i", $id);
    $stmt->execute();
    $result = $stmt->get_result();
    $product = $result->fetch_assoc();
    echo json_encode($product ?: ['error' => 'Product not found']);
    exit;
}

$sql = "SELECT p.*, c.name AS category_name, c.slug AS category_slug
        FROM products p
        JOIN categories c ON p.category_id = c.id";
$params = [];
$types = '';

if ($category) {
    $sql .= " WHERE c.slug = ?";
    $params[] = $category;
    $types .= 's';
}

if ($search) {
    $sql .= ($category ? " AND" : " WHERE") . " p.name LIKE ?";
    $params[] = "%$search%";
    $types .= 's';
}

$sql .= " ORDER BY p.created_at DESC";

$stmt = $conn->prepare($sql);
if ($params) {
    $stmt->bind_param($types, ...$params);
}
$stmt->execute();
$result = $stmt->get_result();

$products = [];
while ($row = $result->fetch_assoc()) {
    $products[] = $row;
}

echo json_encode($products);
