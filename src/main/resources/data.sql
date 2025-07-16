-- USERS
INSERT INTO users (id, first_name, last_name, email, password_hash, role) VALUES
                                                                              (1, 'John', 'Do', 'prateekk21@creditsafe.it', 'shashankK@1', 'USER'),
                                                                              (2, 'Jane', 'Smith', 'jane@example.com', 'hashed_pw_456', 'HOST');

-- EXPERIENCE CATEGORIES
INSERT INTO experience_categories (id, name, description) VALUES
                                                              (1, 'Art', 'Creative and artistic experiences'),
                                                              (2, 'Adventure', 'Thrilling outdoor activities');

-- EXPERIENCES
INSERT INTO experiences (
    id, host_id, category_id, title, description, location, duration_minutes,
    session_type, group_price_per_person, privatePrice, groupMinAttendees,
    groupMaxAttendees
) VALUES
      (1, 2, 1, 'Pottery Workshop', 'Learn the basics of pottery.', 'London', 90,
       'Group', 50, 200, 2, 8),
      (2, 2, 2, 'Mountain Biking', 'Explore scenic mountain trails.', 'Wales', 120,
       'Individual', 75, 0, 1, 1);

-- WISHLIST ITEMS
INSERT INTO wishlist_items (user_id, experience_id) VALUES
                                                        (1, 1),
                                                        (1, 2);
