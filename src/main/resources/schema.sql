-- Drop tables in reverse order of dependency
DROP TABLE IF EXISTS wishlist_items;
DROP TABLE IF EXISTS experiences;
DROP TABLE IF EXISTS experience_categories;
DROP TABLE IF EXISTS users;

-- USERS TABLE
CREATE TABLE users (
                       id INT PRIMARY KEY AUTO_INCREMENT,
                       first_name VARCHAR(255),
                       last_name VARCHAR(255),
                       email VARCHAR(255),
                       password_hash VARCHAR(255),
                       role VARCHAR(50),
                       created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                       updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- EXPERIENCE CATEGORIES
CREATE TABLE experience_categories (
                                       id INT PRIMARY KEY AUTO_INCREMENT,
                                       name VARCHAR(255),
                                       description TEXT
);

-- EXPERIENCES
CREATE TABLE experiences (
                             id INT PRIMARY KEY AUTO_INCREMENT,
                             host_id INT,
                             category_id INT,
                             title VARCHAR(255),
                             description TEXT,
                             location TEXT,
                             duration_minutes INT,
                             session_type VARCHAR(50),
                             group_price_per_person INT, -- ✅ Changed to snake_case
                             privatePrice INT,
                             groupMinAttendees INT,
                             groupMaxAttendees INT,
                             created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                             updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                             FOREIGN KEY (category_id) REFERENCES experience_categories(id),
                             FOREIGN KEY (host_id) REFERENCES users(id)
);

-- WISHLIST ITEMS
CREATE TABLE wishlist_items (
                                id INT PRIMARY KEY AUTO_INCREMENT,
                                user_id INT,
                                experience_id INT,
                                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                                FOREIGN KEY (user_id) REFERENCES users(id),
                                FOREIGN KEY (experience_id) REFERENCES experiences(id)
);
