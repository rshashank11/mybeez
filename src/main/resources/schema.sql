# <<<<<<< HEAD
# -- Drop tables in reverse order of dependency
# DROP TABLE IF EXISTS wishlist_items;
# DROP TABLE IF EXISTS experiences;
# DROP TABLE IF EXISTS experience_categories;
# DROP TABLE IF EXISTS users;
#
# -- USERS TABLE
# CREATE TABLE users (
#                        id INT PRIMARY KEY AUTO_INCREMENT,
#                        first_name VARCHAR(255),
#                        last_name VARCHAR(255),
#                        email VARCHAR(255),
#                        password_hash VARCHAR(255),
#                        role VARCHAR(50),
#                        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
#                        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
# );
#
# -- EXPERIENCE CATEGORIES
# CREATE TABLE experience_categories (
#                                        id INT PRIMARY KEY AUTO_INCREMENT,
#                                        name VARCHAR(255),
#                                        description TEXT
# );
#
# -- EXPERIENCES
# CREATE TABLE experiences (
#                              id INT PRIMARY KEY AUTO_INCREMENT,
#                              host_id INT,
#                              category_id INT,
#                              title VARCHAR(255),
#                              description TEXT,
#                              location TEXT,
#                              duration_minutes INT,
#                              session_type VARCHAR(50),
#                              group_price_per_person INT, -- ✅ Changed to snake_case
#                              privatePrice INT,
#                              groupMinAttendees INT,
#                              groupMaxAttendees INT,
#                              created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
#                              updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
#                              FOREIGN KEY (category_id) REFERENCES experience_categories(id),
#                              FOREIGN KEY (host_id) REFERENCES users(id)
# );
#
# -- WISHLIST ITEMS
# CREATE TABLE wishlist_items (
#                                 id INT PRIMARY KEY AUTO_INCREMENT,
#                                 user_id INT,
#                                 experience_id INT,
#                                 created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
#                                 FOREIGN KEY (user_id) REFERENCES users(id),
#                                 FOREIGN KEY (experience_id) REFERENCES experiences(id)
# );
# =======

# drop table reviews;
# drop table experience_images;
# drop table experiences;
# drop table experience_categories;
# drop table users;


CREATE DATABASE IF NOT EXISTS mybeezdb;
USE mybeezdb;

-- USERS TABLE (FROM INCOMING SCHEMA)
CREATE TABLE IF NOT EXISTS users (
                                     id BIGINT AUTO_INCREMENT PRIMARY KEY,
                                     first_name VARCHAR(100) NOT NULL,
                                     last_name VARCHAR(100) NOT NULL,
                                     email VARCHAR(100) NOT NULL UNIQUE,
                                     password_hash VARCHAR(255) NOT NULL,
                                     role ENUM('ADMIN', 'HOST', 'USER') NOT NULL DEFAULT 'USER',
                                     summary TEXT,
                                     profile_picture_url VARCHAR(255),
                                     registration_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- EXPERIENCE CATEGORIES TABLE (FROM INCOMING SCHEMA)
CREATE TABLE IF NOT EXISTS experience_categories (
                                                     id BIGINT AUTO_INCREMENT PRIMARY KEY,
                                                     name VARCHAR(100) NOT NULL,
                                                     description TEXT
);

-- EXPERIENCES TABLE (FROM INCOMING SCHEMA)
CREATE TABLE IF NOT EXISTS experiences (
                                           id BIGINT AUTO_INCREMENT PRIMARY KEY,
                                           host_id BIGINT,
                                           category_id BIGINT,
                                           title VARCHAR(255),
                                           description TEXT,
                                           location TEXT,
                                           duration_minutes INT,
                                           session_type ENUM('Individual', 'Group'),
                                           image_url VARCHAR(255),
                                           rating FLOAT DEFAULT 0.0,
                                           group_price_per_person INT,
                                           private_price INT,
                                           group_min_attendees INT,
                                           group_max_attendees INT,
                                           created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                                           updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
                                           FOREIGN KEY (host_id) REFERENCES users(id),
                                           FOREIGN KEY (category_id) REFERENCES experience_categories(id)
);

-- EXPERIENCE IMAGES TABLE (FROM INCOMING SCHEMA)
CREATE TABLE IF NOT EXISTS experience_images (
                                                 id BIGINT AUTO_INCREMENT PRIMARY KEY,
                                                 experience_id BIGINT NOT NULL,
                                                 image_url VARCHAR(255) NOT NULL,
                                                 FOREIGN KEY (experience_id) REFERENCES experiences(id)
);

-- REVIEWS TABLE (FROM INCOMING SCHEMA)
CREATE TABLE IF NOT EXISTS reviews (
                                       id BIGINT AUTO_INCREMENT PRIMARY KEY,
                                       experience_id BIGINT NOT NULL,
                                       reviewer_name VARCHAR(100) NOT NULL,
                                       review_text TEXT,
                                       rating INT CHECK (rating BETWEEN 1 AND 5),
                                       created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                                       FOREIGN KEY (experience_id) REFERENCES experiences(id) ON DELETE CASCADE
);

-- WISHLIST ITEMS TABLE (ADDED FROM YOUR SCHEMA AND ADAPTED)
CREATE TABLE IF NOT EXISTS wishlist_items (
                                              id BIGINT PRIMARY KEY AUTO_INCREMENT,
                                              user_id BIGINT,
                                              experience_id BIGINT,
                                              created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                                              FOREIGN KEY (user_id) REFERENCES users(id),
                                              FOREIGN KEY (experience_id) REFERENCES experiences(id)
);
