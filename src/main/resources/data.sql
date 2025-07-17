USE mybeezdb;

-- Clear all tables before seeding new data
SET FOREIGN_KEY_CHECKS = 0;
TRUNCATE TABLE experiences;
TRUNCATE TABLE experience_categories;
TRUNCATE TABLE users;
TRUNCATE TABLE experience_images;
TRUNCATE TABLE reviews;
TRUNCATE TABLE wishlist_items; -- Added from your script
SET FOREIGN_KEY_CHECKS = 1;

-- Seed Users Table
INSERT INTO users (id, first_name, last_name, email, password_hash, role, summary, profile_picture_url)
VALUES
    (1, 'Lina', 'Smith', 'lina@example.com', 'hashedpassword1', 'HOST', 'Passionate yoga teacher and wellness coach based in Cardiff Bay, dedicated to helping individuals find balance, strength, and inner peace.', '/images/host1.jpg'),
    (2, 'James', 'Brown', 'james@example.com', 'hashedpassword2', 'HOST', 'Creative photographer and experienced tour guide based in London, committed to capturing the city’s vibrant energy and sharing its hidden stories.', '/images/host2.jpg'),
    (3, 'Amina', 'Bennani', 'amina@example.com', 'hashedpassword3', 'HOST', 'Skilled chef specializing in authentic Moroccan cuisine, passionate about bringing people together through food.', '/images/host3.jpg');

-- ADDED: A regular user for the wishlist functionality
INSERT INTO users (id, first_name, last_name, email, password_hash, role)
VALUES
    (4, 'John', 'Doe', 'john.doe@example.com', 'hashed_pw_123', 'USER');

-- Seed Experience Categories Table
INSERT INTO experience_categories (id, name, description)
VALUES
    (1, 'Wellness', 'Activities focused on mental and physical well-being'),
    (2, 'Photography', 'Capture life through the lens'),
    (3, 'Cooking', 'Explore culinary arts and traditional cooking');

-- Seed Experiences Table
INSERT INTO experiences (id, host_id, category_id, title, description, location, duration_minutes, session_type, group_price_per_person, private_price, group_min_attendees, group_max_attendees, image_url)
VALUES
    (1, 1, 1, 'Sunset Yoga by the Sea', 'Join us for a calming sunset yoga session overlooking the waves of Cardiff Bay.', 'Cardiff Bay, Wales', 90, 'Group', 25, NULL, 3, 10, '/images/yoga1.jpg'),
    (2, 2, 2, 'Street Photography Masterclass', 'Explore urban photography techniques in this hands-on city tour experience.', 'Central London', 120, 'Individual', NULL, 80, NULL, NULL, '/images/photography1.jpg'),
    (3, 3, 3, 'Moroccan Cooking Experience', 'Learn to make traditional Moroccan tagines and mint tea with a local chef.', 'Casablanca, Morocco', 150, 'Group', 30, NULL, 2, 8, '/images/cooking1.jpg');

-- Seed Experience Images Table
INSERT INTO experience_images (experience_id, image_url) VALUES
                                                             (1, '/images/yoga1.jpg'),
                                                             (1, '/images/yoga2.jpg'),
                                                             (1, '/images/yoga3.jpg'),
                                                             (1, '/images/yoga4.jpg'),
                                                             (1, '/images/yoga5.jpg'),
                                                             (2, '/images/photography1.jpg'),
                                                             (2, '/images/photography2.jpg'),
                                                             (2, '/images/photography3.jpg'),
                                                             (2, '/images/photography4.jpg'),
                                                             (3, '/images/cooking1.jpg'),
                                                             (3, '/images/cooking2.jpg'),
                                                             (3, '/images/cooking3.jpg'),
                                                             (3, '/images/cooking4.jpg');


-- Seed Reviews Table
INSERT INTO reviews (experience_id, reviewer_name, review_text, rating)
VALUES
    (1, 'David Chen', 'An amazing and calming yoga session by the sea.', 5),
    (1, 'Emily Nguyen', 'Loved the peaceful setting and flow.', 4),
    (2, 'Alex Patel', 'Learned a lot about street photography. Highly recommended!', 5),
    (3, 'John Smith', 'Authentic Moroccan experience, would go again!', 4),
    (3, 'Fatima Zahra', 'Incredible food, atmosphere, and instruction.', 5);

-- ADDED: Seed Wishlist Items Table
INSERT INTO wishlist_items (user_id, experience_id)
VALUES
    (4, 1), -- John Doe wishlists 'Sunset Yoga by the Sea'
    (4, 3); -- John Doe wishlists 'Moroccan Cooking Experience'