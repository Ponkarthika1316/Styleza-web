CREATE DATABASE IF NOT EXISTS styleza;
USE styleza;

CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE categories (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(50) NOT NULL,
    slug VARCHAR(50) UNIQUE NOT NULL
);

INSERT INTO categories (name, slug) VALUES
('Beauty', 'beauty'),
('Fashion', 'fashion'),
('Home', 'home'),
('Footwear', 'footwear'),
('Accessories', 'accessories');

CREATE TABLE products (
    id INT AUTO_INCREMENT PRIMARY KEY,
    category_id INT NOT NULL,
    name VARCHAR(100) NOT NULL,
    price DECIMAL(10,2) NOT NULL,
    image VARCHAR(200) NOT NULL,
    sizes VARCHAR(100),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (category_id) REFERENCES categories(id)
);

INSERT INTO products (category_id, name, price, image, sizes) VALUES
-- Fashion (id=2)
(2, 'Printed T-Shirt', 799, 'images/tshirt.jpg', NULL),
(2, 'Women Dress', 1499, 'images/dress.jpg', NULL),
(2, 'Kids Wear', 999, 'images/kidswear.jpg', NULL),
(2, 'Traditional Wear', 1299, 'images/traditional.jpg', NULL),
(2, 'Women Summer Dress', 1499, 'images/dress.jpg', 'S | M | L | XL'),
(2, 'Traditional Kurti', 999, 'images/kurti.jpg', 'S | M | L | XL'),
(2, 'Stylish Crop Top', 699, 'images/croptop.jpg', 'S | M | L'),
(2, 'Peplum Top', 799, 'images/peplum top.jpg', 'S | M | L'),
(2, 'Women Jeans', 1199, 'images/jeanswomen.jpg', '28 | 30 | 32 | 34'),
(2, 'Women Hoodie', 1299, 'images/womenshoodie.jpg', 'S | M | L | XL'),
(2, 'Casual Shirt', 899, 'images/shirt.jpeg', 'S | M | L | XL'),
(2, 'Men Hoodie', 1399, 'images/hoodie.jpg', 'S | M | L | XL'),
(2, 'Stylish Lehenga', 1599, 'images/lehenga.jpg', 'S | M | L'),
(2, 'Elegant Saree', 1799, 'images/saree.jpg', 'S | M | L'),
(2, 'Stylish Anarkali', 1299, 'images/anarkali.jpg', 'S | M | L'),
-- Beauty (id=1)
(1, 'Matte Lipstick', 499, 'images/lipstick.jpg', NULL),
(1, 'Volume Mascara', 699, 'images/mascara.jpg', NULL),
(1, 'Face Primer', 399, 'images/primer.jpg', NULL),
(1, 'Compact Powder', 599, 'images/powder.jpeg', NULL),
(1, 'Luxury Perfume', 1299, 'images/perfume.png', NULL),
(1, 'Makeup Pouch', 299, 'images/mackuppouch.jpg', NULL),
(1, 'BB Cream', 399, 'images/bbcream.jpg', NULL),
(1, 'Lip Liner', 249, 'images/lipliner.jpg', NULL),
(1, 'Moisturizing Cream', 499, 'images/moisturizing.jpg', NULL),
(1, 'SPF Sunscreen', 349, 'images/sunscreen.jpg', NULL),
(1, 'ELF Beauty Kit', 1499, 'images/elfproducts.jpeg', NULL),
-- Home (id=3)
(3, 'Decorative Candle', 499, 'images/home/candle.jpg', NULL),
(3, 'Modern Wall Clock', 1299, 'images/home/clock.jpg', NULL),
(3, 'Decor Doll', 799, 'images/home/doll.jpg', NULL),
(3, 'Wooden Key Holder', 699, 'images/home/keyholder.jpg', NULL),
(3, 'Decor Light', 1599, 'images/home/light.jpg', NULL),
(3, 'Designer Mirror', 1899, 'images/home/mirror.jpg', NULL),
(3, 'Decor Pots', 999, 'images/home/pots.jpg', NULL),
(3, 'Wall Decor Frame', 1499, 'images/home/walldecor.jpg', NULL),
(3, 'Wooden Decor Set', 2199, 'images/home/woodenset.jpg', NULL),
-- Footwear (id=4)
(4, 'Crocs Sandals', 1299, 'images/footwear/crocs.jpg', '6 | 7 | 8 | 9'),
(4, 'Cut Shoes', 1499, 'images/footwear/cutshoe.jpg', '6 | 7 | 8 | 9'),
(4, 'Flip Flops', 499, 'images/footwear/flipflop.jpg', '6 | 7 | 8 | 9'),
(4, 'Stylish Heels', 1999, 'images/footwear/heels.jpg', '5 | 6 | 7 | 8'),
(4, 'Men Formal Shoes', 2499, 'images/footwear/mensformal.jpg', '7 | 8 | 9 | 10'),
(4, 'Men Sandals', 999, 'images/footwear/menssandals.jpg', '7 | 8 | 9 | 10'),
(4, 'Men Casual Shoes', 1799, 'images/footwear/mensshoe.jpg', '7 | 8 | 9 | 10'),
(4, 'Pencil Heels', 2299, 'images/footwear/pencilheel.jpg', '5 | 6 | 7 | 8'),
(4, 'Comfort Slippers', 599, 'images/footwear/slipper.jpg', '6 | 7 | 8 | 9'),
(4, 'Women Casual Shoes', 1899, 'images/footwear/womenshoe.jpg', '5 | 6 | 7 | 8'),
-- Accessories (id=5)
(5, 'Hand Bag', 1499, 'images/accessories/bags.jpg', NULL),
(5, 'Bow Phone Case', 499, 'images/accessories/bowcase.jpg', NULL),
(5, 'Bracelet', 699, 'images/accessories/bracelet.jpg', NULL),
(5, 'Gold Chain', 1199, 'images/accessories/chain.jpg', NULL),
(5, 'Clutch Bag', 999, 'images/accessories/clutch.jpg', NULL),
(5, 'Stylish Earrings', 399, 'images/accessories/earrings.jpg', NULL),
(5, 'Flower Hair Clip', 299, 'images/accessories/flowerclip.jpg', NULL),
(5, 'Traditional Jumka', 599, 'images/accessories/jumka.jpg', NULL),
(5, 'Key Chain', 199, 'images/accessories/keychain.jpg', NULL),
(5, 'Designer Phone Case', 599, 'images/accessories/phonecase.jpg', NULL),
(5, 'Finger Ring', 499, 'images/accessories/ring.jpg', NULL),
(5, 'Hair Scrunches', 299, 'images/accessories/scrunches.jpg', NULL),
(5, 'Classic Watch', 1999, 'images/accessories/watch.jpg', NULL);

CREATE TABLE cart (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    product_id INT NOT NULL,
    quantity INT DEFAULT 1,
    size VARCHAR(20),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE
);

CREATE TABLE orders (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    total DECIMAL(10,2) NOT NULL,
    status VARCHAR(50) DEFAULT 'pending',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE TABLE order_items (
    id INT AUTO_INCREMENT PRIMARY KEY,
    order_id INT NOT NULL,
    product_id INT NOT NULL,
    quantity INT NOT NULL,
    price DECIMAL(10,2) NOT NULL,
    size VARCHAR(20),
    FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
    FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE
);

CREATE TABLE wishlist (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    product_id INT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE,
    UNIQUE KEY unique_wishlist (user_id, product_id)
);
