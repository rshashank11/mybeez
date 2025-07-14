-- Step 1: Disable foreign key checks
SET FOREIGN_KEY_CHECKS = 0;

-- Step 2: Truncate child tables first
TRUNCATE TABLE experience_session_types;
TRUNCATE TABLE availability;
TRUNCATE TABLE experience_images;
TRUNCATE TABLE experiences;
TRUNCATE TABLE experience_categories;
TRUNCATE TABLE users;

-- Step 3: Re-enable foreign key checks
SET FOREIGN_KEY_CHECKS = 1;

-- Step 4: Insert fresh data

-- USERS
INSERT INTO users (id, first_name, last_name, email, password_hash, user_role) VALUES
(1, 'Test', 'Host', 'host@test.com', 'password', 'ROLE_HOST');

-- CATEGORIES
INSERT INTO experience_categories (id, name, description) VALUES
(1, 'Food & Drink', 'Cooking classes, wine tastings, and food tours.'),
(2, 'Arts & Culture', 'Museum tours, pottery, painting classes, and concerts.'),
(3, 'Nature & Outdoors', 'Hiking, kayaking, stargazing, and wildlife tours.'),
(4, 'Sports & Fitness', 'Rock climbing, running clubs, yoga, and gym classes.'),
(5, 'Health & Wellness', 'Meditation retreats, spa days, and mindfulness workshops.'),
(6, 'Entertainment', 'Comedy shows, live music, themed parties, and local gigs.'),
(7, 'Workshops & Skills', 'Crafting, coding, public speaking, and other skills.');

-- EXPERIENCES (corrected for no "location" field)
INSERT INTO experiences (
  id, title, description,
  address, city, postcode, latitude, longitude,
  status, host_id, category_id,
  group_price_per_person, private_price_per_session, group_min_attendees,
  created_at, updated_at, duration_in_minutes
) VALUES
(1, 'Pottery Workshop', 'Learn pottery...', 'Creative Arts Studio', 'Cardiff', 'CF10 1AA', 51.4816, -3.1791, 'PENDING', 1, 2, 75, 300, 2, NOW(), NOW(), 120),
(2, 'Live Music Night', 'Enjoy music...', 'The Acoustic Lounge', 'Cardiff', 'CF10 1AB', 51.4820, -3.1780, 'PENDING', 1, 6, 25, 150, 2, NOW(), NOW(), 90),
(3, 'Rock Climbing Adventure', 'Challenge yourself...', 'Mountain High Center', 'Brecon', 'LD3 7NH', 51.9462, -3.3907, 'PENDING', 1, 4, 90, 400, 2, NOW(), NOW(), 180),
(4, 'Italian Cooking Class', 'Master Italian cuisine...', 'The Culinary Corner', 'Cardiff', 'CF10 1AE', 51.4812, -3.1795, 'APPROVED', 1, 1, 120, 500, 4, NOW(), NOW(), 150);

-- IMAGES
INSERT INTO experience_images (url, public_id, experience_id) VALUES
('https://plus.unsplash.com/premium_photo-1706115464365-a82276f7e7b4', 'pottery_001', 1),
('https://images.unsplash.com/photo-1514525253161-7a46d19cd819', 'music_002', 2),
('https://images.unsplash.com/photo-1727059610166-3c47407d54f8', 'climb_003', 3),
('https://images.unsplash.com/photo-1684823906761-30fd02a961cf', 'cook_004', 4);


-- AVAILABILITY
INSERT INTO availability (date, start_time, end_time, capacity, experience_id) VALUES
('2025-09-10', '14:00:00', '17:00:00', 10, 1),
('2025-09-12', '19:00:00', '22:00:00', 20, 2),
('2025-09-15', '09:00:00', '13:00:00', 8, 3),
('2025-09-20', '11:00:00', '15:00:00', 12, 4);

-- SESSION TYPES
INSERT INTO experience_session_types (experience_id, session_type) VALUES
(1, 'GROUP'),
(2, 'GROUP'),
(3, 'GROUP'),
(4, 'GROUP');
