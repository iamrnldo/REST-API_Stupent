-- Aktifkan extension uuid
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Buat tabel menus
CREATE TABLE menus (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    description TEXT,
    price INTEGER NOT NULL,
    is_available BOOLEAN DEFAULT TRUE,
    image_path TEXT,
    image_url TEXT,
    created_at TIMESTAMP DEFAULT NOW(),
    is_deleted BOOLEAN DEFAULT FALSE
);

-- Insert sample data
INSERT INTO menus (name, description, price, is_available, image_path, image_url)
VALUES
    ('Nasi Goreng', 'Nasi goreng spesial dengan telur dan ayam', 25000, TRUE, '/images/nasi-goreng.jpg', 'https://example.com/images/nasi-goreng.jpg'),
    ('Mie Ayam', 'Mie ayam dengan pangsit dan bakso', 20000, TRUE, '/images/mie-ayam.jpg', 'https://example.com/images/mie-ayam.jpg'),
    ('Es Teh Manis', 'Teh manis dingin segar', 5000, TRUE, '/images/es-teh.jpg', 'https://example.com/images/es-teh.jpg'),
    ('Sate Ayam', 'Sate ayam 10 tusuk dengan lontong', 30000, TRUE, '/images/sate-ayam.jpg', 'https://example.com/images/sate-ayam.jpg'),
    ('Bakso Sapi', 'Bakso sapi dengan mie dan tahu', 22000, FALSE, '/images/bakso.jpg', 'https://example.com/images/bakso.jpg');