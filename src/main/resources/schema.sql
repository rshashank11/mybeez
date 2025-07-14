<<<<<<< HEAD
CREATE DATABASE IF NOT EXISTS mybeez_db;
USE mybeez_db;

-- USERS TABLE
CREATE TABLE IF NOT EXISTS users (
                                     id INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
                                     first_name VARCHAR(100),
                                     last_name VARCHAR(100),
                                     email VARCHAR(255) UNIQUE,
                                     password_hash VARCHAR(255),
                                     role VARCHAR(50),
                                     created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                                     updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- EXPERIENCE CATEGORIES TABLE
CREATE TABLE IF NOT EXISTS experience_categories (
                                                     id INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
                                                     name VARCHAR(100),
                                                     description TEXT
) ENGINE=InnoDB;

-- EXPERIENCES TABLE

CREATE TABLE IF NOT EXISTS experiences (
                                           id INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
                                           host_id INT UNSIGNED,
                                           category_id INT UNSIGNED,
                                           title VARCHAR(255),
                                           description TEXT,
                                           location TEXT,
                                           duration_minutes INT,
                                           session_type ENUM('Individual', 'Group'),
                                           groupPricePerPerson INT,
                                           privatePrice INT,
                                           groupMinAttendees INT,
                                           groupMaxAttendees INT,
                                           rating DECIMAL(2,1) DEFAULT 0.0,
                                           reviews_count INT DEFAULT 0,
                                           created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                                           updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
                                           FOREIGN KEY (host_id) REFERENCES users(id),
                                           FOREIGN KEY (category_id) REFERENCES experience_categories(id)
) ENGINE=InnoDB;



# AVAILABILITY TABLE
CREATE TABLE IF NOT EXISTS availability (
                                            id INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
                                            experience_id INT UNSIGNED NOT NULL,
                                            available_date DATE,
                                            start_time TIME,
                                            end_time TIME,
                                            capacity INT,
                                            FOREIGN KEY (experience_id) REFERENCES experiences(id)
) ENGINE=InnoDB;



-- BOOKINGS TABLE
# CREATE TABLE IF NOT EXISTS bookings (
#                                         id INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
#                                         user_id INT UNSIGNED NOT NULL,
#                                         experience_id INT UNSIGNED NOT NULL,
#                                         availability_id INT UNSIGNED NOT NULL,
#                                         status ENUM('Confirmed', 'Cancelled', 'Completed') DEFAULT 'Confirmed',
#                                         total_price DECIMAL(10,2),
#                                         created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
#                                         updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
#                                         FOREIGN KEY (user_id) REFERENCES users(id),
#                                         FOREIGN KEY (experience_id) REFERENCES experiences(id),
#                                         FOREIGN KEY (availability_id) REFERENCES availability(id)
# ) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS experience_images (
                                                 id INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
                                                 experience_id INT UNSIGNED NOT NULL,
                                                 url TEXT NOT NULL,
                                                 alt_text TEXT,
                                                 created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                                                 updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
                                                 FOREIGN KEY (experience_id) REFERENCES experiences(id) ON DELETE CASCADE
    ) ENGINE=InnoDB;

=======

# drop table reviews;
# drop table experience_images;
# drop table experiences;
# drop table experience_categories;
# drop table users;


CREATE DATABASE IF NOT EXISTS mybeezdb;
USE mybeezdb;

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

CREATE TABLE IF NOT EXISTS experience_categories (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    description TEXT
);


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

CREATE TABLE IF NOT EXISTS experience_images (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    experience_id BIGINT NOT NULL,
    image_url VARCHAR(255) NOT NULL,
    FOREIGN KEY (experience_id) REFERENCES experiences(id)
);

CREATE TABLE IF NOT EXISTS reviews (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    experience_id BIGINT NOT NULL,
    reviewer_name VARCHAR(100) NOT NULL,
    review_text TEXT,
    rating INT CHECK (rating BETWEEN 1 AND 5),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (experience_id) REFERENCES experiences(id) ON DELETE CASCADE
);
>>>>>>> fc9783e48098b9f208382e5141fd27a306536e81
