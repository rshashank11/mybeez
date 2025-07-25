-- Step 1: Disable foreign key checks to allow truncating
SET FOREIGN_KEY_CHECKS = 0;

-- Step 2: Truncate all tables to ensure a clean slate
TRUNCATE TABLE wishlist_items;
TRUNCATE TABLE reviews;
TRUNCATE TABLE experience_images;
TRUNCATE TABLE availability;
TRUNCATE TABLE experience_session_types;
TRUNCATE TABLE experience_tags;
TRUNCATE TABLE experiences;
TRUNCATE TABLE locations;
TRUNCATE TABLE experience_categories;
TRUNCATE TABLE users;

-- Step 3: Re-enable foreign key checks
SET FOREIGN_KEY_CHECKS = 1;

-- Step 4: Insert fresh data into the corrected schema


-- USERS (Hosts 1-3 and User 4)
INSERT INTO users (id, first_name, last_name, email, password_hash, role, summary, profile_picture_url, created_at, updated_at, registration_date, active) VALUES
                                                                                                                                                               (1, 'Lina', 'Smith', 'lina@example.com', '$2a$10$Pr3sF5a2xW3y4S5b6c7D8e.G9H0i1J2k3L4m5N6o7P8q9R0s1T2u', 'HOST', 'Passionate yoga teacher and wellness coach.', '/images/host1.jpg', NOW(), NOW(), CURRENT_TIMESTAMP, b'1'),
                                                                                                                                                               (2, 'James', 'Brown', 'james@example.com', '$2a$10$Pr3sF5a2xW3y4S5b6c7D8e.G9H0i1J2k3L4m5N6o7P8q9R0s1T2u', 'HOST', 'Creative photographer and experienced tour guide.', '/images/host2.jpg', NOW(), NOW(), CURRENT_TIMESTAMP, b'1'),
                                                                                                                                                               (3, 'Amina', 'Bennani', 'amina@example.com', '$2a$10$Pr3sF5a2xW3y4S5b6c7D8e.G9H0i1J2k3L4m5N6o7P8q9R0s1T2u', 'HOST', 'Skilled chef specializing in authentic Moroccan cuisine.', '/images/host3.jpg', NOW(), NOW(), CURRENT_TIMESTAMP, b'1'),
                                                                                                                                                               (4, 'John', 'Doe', 'john.doe@example.com', '$2a$10$Pr3sF5a2xW3y4S5b6c7D8e.G9H0i1J2k3L4m5N6o7P8q9R0s1T2u', 'USER', 'Regular user for testing.', NULL, NOW(), NOW(), CURRENT_TIMESTAMP, b'1'),
                                                                                                                                                               (5, 'Mohamed', 'Sheekh', 'Mohamedsheekhadmin@example.com', '$2a$10$H3BvQnZIb5X7N0U1tZmUT.RnXcMP79U4oN.4by/zLEJ8ZzfrZdxMW', 'ADMIN', 'System administrator.', '/images/admin.jpg', NOW(), NOW(), CURRENT_TIMESTAMP, b'1');

-- USERS
INSERT INTO users (id, first_name, last_name, email, password_hash, role, summary, profile_picture_url, created_at, updated_at)
VALUES
    (1, 'Lina', 'Smith', 'lina@example.com', '$2a$10$Pr3sF5a2xW3y4S5b6c7D8e.G9H0i1J2k3L4m5N6o7P8q9R0s1T2u', 'HOST', 'Passionate yoga teacher and wellness coach.', '/images/host1.jpg', NOW(), NOW()),
    (2, 'James', 'Brown', 'james@example.com', '$2a$10$Pr3sF5a2xW3y4S5b6c7D8e.G9H0i1J2k3L4m5N6o7P8q9R0s1T2u', 'HOST', 'Creative photographer and experienced tour guide.', '/images/host2.jpg', NOW(), NOW()),
    (3, 'Amina', 'Bennani', 'amina@example.com', '$2a$10$Pr3sF5a2xW3y4S5b6c7D8e.G9H0i1J2k3L4m5N6o7P8q9R0s1T2u', 'HOST', 'Skilled chef specializing in authentic Moroccan cuisine.', '/images/host3.jpg', NOW(), NOW()),
    (4, 'John', 'Doe', 'john.doe@example.com', '$2a$10$Pr3sF5a2xW3y4S5b6c7D8e.G9H0i1J2k3L4m5N6o7P8q9R0s1T2u', 'USER', 'Regular user for testing.', NULL, NOW(), NOW()),
    (5, 'Shashank', 'Ramesha', 'shashank@gmail.com', '$2a$10$0SaeCTgfwDUvN/i8wpS2B.RBAauHw.7csV6Wg/dWDfycwg92IucrG', 'HOST', 'The main host for testing.', NULL, NOW(), NOW());


-- CATEGORIES
INSERT INTO experience_categories (id, name, description) VALUES
                                                              (1, 'Food & Drink', 'Cooking classes, wine tastings, and food tours.'),
                                                              (2, 'Arts & Culture', 'Museum tours, pottery, painting classes, and concerts.'),
                                                              (3, 'Nature & Outdoors', 'Hiking, kayaking, stargazing, and wildlife tours.'),
                                                              (4, 'Fitness & Wellness', 'Yoga, gym classes, meditation retreats, and mindfulness workshops.'),
                                                              (5, 'Entertainment', 'Comedy shows, live music, themed parties, and local gigs.'),
                                                              (6, 'Workshops & Skills', 'Crafting, coding, public speaking, and other skills.');

-- LOCATIONS
INSERT INTO locations (id, address, city, postcode) VALUES
                                                        (1, 'Cardiff Bay', 'Cardiff', 'CF10 4GA'),
                                                        (2, 'Central London', 'London', 'WC2N 5DN'),
                                                        (3, 'Souk Semmarine', 'Marrakesh', '40000'),
                                                        (4, 'Cardiff Castle', 'Cardiff', 'CF10 3RB'),
                                                        (5, 'Gower Peninsula', 'Swansea', 'SA3 1DE');


-- EXPERIENCES
INSERT INTO experiences (id, title, description, status, host_id, category_id, location_id, group_price_per_person, private_price_per_session, created_at, updated_at, duration_in_minutes, rating)
VALUES
    (1, 'Sunset Yoga by the Sea', 'Join us for a calming sunset yoga session overlooking the waves of Cardiff Bay.', 'APPROVED', 1, 4, 1, 25.00, 120.00, NOW(), NOW(), 90, 4.5),
    (2, 'Street Photography Masterclass', 'Explore urban photography techniques in this hands-on city tour experience.', 'APPROVED', 2, 2, 2, 60.00, 80.00, NOW(), NOW(), 120, 5.0),
    (3, 'Moroccan Cooking Experience', 'Learn to make traditional Moroccan tagines and mint tea with a local chef.', 'APPROVED', 3, 1, 3, 30.00, 150.00, NOW(), NOW(), 150, 4.5),
    (4, 'Cardiff History Tour', 'A walking tour of Cardiff Castle and surrounding historic sites.', 'PENDING', 5, 2, 4, 35.00, 140.00, NOW(), NOW(), 180, NULL),
    (5, 'Gower Coastline Hike', 'A beautiful and challenging hike along the stunning Gower coastline.', 'APPROVED', 5, 3, 5, 50.00, 200.00, NOW(), NOW(), 240, NULL),
    (6, 'Baking Welsh Cakes', 'A fun and delicious workshop learning to make traditional Welsh cakes.', 'COMPLETED', 5, 1, 1, 40.00, 160.00, NOW(), NOW(), 90, NULL);


-- IMAGES
INSERT INTO experience_images (experience_id, url, public_id) VALUES
                                                                  (1, '/images/yoga1.jpg', 'img_y1'),
                                                                  (1, '/images/yoga2.jpg', 'img_y2'),
                                                                  (1, '/images/yoga3.jpg', 'img_y3'),
                                                                  (1, '/images/yoga4.jpg', 'img_y4'),
                                                                  (1, '/images/yoga5.jpg', 'img_y5'),
                                                                  (2, '/images/photography1.jpg', 'img_p1'),
                                                                  (2, '/images/photography2.jpg', 'img_p2'),
                                                                  (2, '/images/photography3.jpg', 'img_p3'),
                                                                  (2, '/images/photography4.jpg', 'img_p4'),
                                                                  (3, '/images/cooking1.jpg', 'img_c1'),
                                                                  (3, '/images/cooking2.jpg', 'img_c2'),
                                                                  (3, '/images/cooking3.jpg', 'img_c3'),
                                                                  (3, '/images/cooking4.jpg', 'img_c4'),
                                                                  (4, 'https://res.cloudinary.com/dxzxsw8qn/image/upload/v1753136499/vabgqhszu694jhq1uuny.jpg', 'img_h1'),
                                                                  (5, 'https://res.cloudinary.com/dxzxsw8qn/image/upload/v1753136499/vabgqhszu694jhq1uuny.jpg', 'img_h2'),
                                                                  (6, 'https://res.cloudinary.com/dxzxsw8qn/image/upload/v1753136499/vabgqhszu694jhq1uuny.jpg', 'img_h3');


-- AVAILABILITY
INSERT INTO availability (date, start_time, end_time, capacity, experience_id) VALUES
                                                                                   ('2026-08-10', '18:00:00', '19:30:00', 15, 1),
                                                                                   ('2026-08-12', '10:00:00', '12:00:00', 5, 2),
                                                                                   ('2026-08-15', '11:00:00', '13:30:00', 12, 3),
                                                                                   ('2026-09-01', '10:00:00', '13:00:00', 10, 4), -- Pending (Future)
                                                                                   ('2026-09-05', '09:00:00', '13:00:00', 8, 5),   -- Approved (Future)
                                                                                   ('2024-06-20', '14:00:00', '15:30:00', 10, 6);  -- Completed (Past)


-- SESSION TYPES
INSERT INTO experience_session_types (experience_id, session_type) VALUES
                                                                       (1, 'GROUP'), (1, 'PRIVATE'),
                                                                       (2, 'GROUP'), (2, 'PRIVATE'),
                                                                       (3, 'GROUP'), (3, 'PRIVATE'),
                                                                       (4, 'GROUP'),
                                                                       (5, 'PRIVATE'),
                                                                       (6, 'GROUP'), (6, 'PRIVATE');


-- REVIEWS
INSERT INTO reviews (experience_id, reviewer_name, review_text, rating, created_at, updated_at)
VALUES
    (1, 'David Chen', 'An amazing and calming yoga session by the sea.', 5, NOW(), NOW()),
    (1, 'Emily Nguyen', 'Loved the peaceful setting and flow.', 4, NOW(), NOW()),
    (2, 'Alex Patel', 'Learned a lot about street photography. Highly recommended!', 5, NOW(), NOW()),
    (3, 'John Smith', 'Authentic Moroccan experience, would go again!', 4, NOW(), NOW()),
    (3, 'Fatima Zahra', 'Incredible food, atmosphere, and instruction.', 5, NOW(), NOW());


-- WISHLIST
INSERT INTO wishlist_items (user_id, experience_id)
VALUES
    (4, 1),
    (4, 3);