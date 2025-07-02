DELETE FROM experiences;
DELETE FROM experience_categories;
DELETE FROM users;

INSERT INTO users (id, first_name, last_name, email, password_hash, role) VALUES
                                                                              (1, 'Alice', 'Smith', 'alice@example.com', 'hashed_pw1', 'host'),
                                                                              (2, 'Bob', 'Johnson', 'bob@example.com', 'hashed_pw2', 'host'),
                                                                              (3, 'Clara', 'Williams', 'clara@example.com', 'hashed_pw3', 'host'),
                                                                              (4, 'David', 'Brown', 'david@example.com', 'hashed_pw4', 'host'),
                                                                              (5, 'Eva', 'Jones', 'eva@example.com', 'hashed_pw5', 'host');

INSERT INTO experience_categories (id, name, description) VALUES
                                                              (1, 'Adventure', 'Outdoor and adrenaline activities'),
                                                              (2, 'Cooking', 'Learn to prepare dishes from around the world'),
                                                              (3, 'Arts', 'Painting, sculpture, creative activities'),
                                                              (4, 'Photography', 'Tours and workshops with photographers'),
                                                              (5, 'Nature', 'Wildlife and natural exploration'),
                                                              (6, 'Food', 'Tasting tours and culinary events');

INSERT INTO experiences
(host_id, category_id, title, description, location, duration_minutes, session_type,
 group_price_per_person, private_price, group_min_attendees, group_max_attendees,
 rating, reviews_count)
VALUES
    (1, 1, 'Sunset Kayaking', 'Paddle under golden skies along the scenic coastline.', 'Brighton Beach, UK', 120, 'Group', 35, 150, 2, 8, 4.7, 15),
    (2, 2, 'Sushi Masterclass', 'Learn authentic sushi with a Tokyo chef.', 'Tokyo, Japan', 90, 'Group', 55, 220, 3, 10, 4.9, 32),
    (3, 3, 'Paris Painting Night', 'Sip wine and paint with local artists.', 'Montmartre, Paris', 150, 'Group', 28, 100, 4, 15, 4.6, 22),
    (4, 1, 'Mountain Hike', 'Explore hidden trails with stunning views.', 'Lake District, UK', 240, 'Group', 40, 180, 2, 6, 4.8, 18),
    (5, 4, 'Street Photography', 'Capture vibrant city scenes.', 'New York City, USA', 120, 'Group', 30, 120, 3, 12, 4.5, 9),
    (1, 2, 'Pasta Workshop', 'Make pasta in a rustic Italian farmhouse kitchen.', 'Tuscany, Italy', 180, 'Group', 45, 200, 2, 8, 4.9, 41),
    (2, 1, 'Mediterranean Sailing', 'Cruise crystal waters and swim in secret coves.', 'Santorini, Greece', 480, 'Group', 120, 600, 4, 12, 4.7, 27),
    (3, 5, 'Wildlife Safari', 'Spot lions and elephants on a guided jeep tour.', 'Masai Mara, Kenya', 360, 'Group', 95, 400, 3, 10, 4.8, 34),
    (4, 3, 'Dance Experience', 'Express yourself in a modern dance studio.', 'Berlin, Germany', 90, 'Group', 25, 90, 2, 15, 4.4, 13),
    (5, 6, 'Market Food Tour', 'Taste local treats with a guide through bustling markets.', 'Bangkok, Thailand', 120, 'Group', 35, 140, 3, 12, 4.6, 19);
