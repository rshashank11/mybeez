INSERT INTO users (id, first_name, last_name, email, password_hash, role)
VALUES
    (1, 'Alice', 'Smith', 'alice@example.com', 'hashed_pw1', 'host'),
    (2, 'Bob', 'Johnson', 'bob@example.com', 'hashed_pw2', 'host'),
    (3, 'Clara', 'Williams', 'clara@example.com', 'hashed_pw3', 'host'),
    (4, 'David', 'Brown', 'david@example.com', 'hashed_pw4', 'host'),
    (5, 'Eva', 'Jones', 'eva@example.com', 'hashed_pw5', 'host');



INSERT INTO experience_categories (name, description)
VALUES
    ('Adventure', 'Outdoor and adrenaline activities'),
    ('Cooking', 'Learn to prepare dishes from around the world'),
    ('Arts', 'Painting, sculpture, creative activities'),
    ('Photography', 'Tours and workshops with photographers'),
    ('Nature', 'Wildlife and natural exploration'),
    ('Food', 'Tasting tours and culinary events');

INSERT INTO experiences
(host_id, category_id, title, description, location, duration_minutes, session_type, groupPricePerPerson, privatePrice, groupMinAttendees, groupMaxAttendees, rating, reviews_count)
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

INSERT INTO availability (experience_id, available_date, start_time, end_time, capacity)
VALUES
    (1, '2025-07-10', '18:00:00', '20:00:00', 8),
    (1, '2025-07-12', '18:00:00', '20:00:00', 8),
    (2, '2025-07-15', '14:00:00', '16:00:00', 10),
    (3, '2025-07-20', '19:00:00', '21:00:00', 12),
    (4, '2025-07-18', '08:00:00', '12:00:00', 5),
    (5, '2025-07-22', '16:00:00', '18:00:00', 6),
    (6, '2025-07-25', '11:00:00', '13:00:00', 8),
    (7, '2025-07-28', '09:00:00', '17:00:00', 12),
    (8, '2025-07-30', '06:00:00', '10:00:00', 6),
    (9, '2025-08-02', '15:00:00', '17:00:00', 10),
    (10,'2025-08-05', '10:00:00', '12:00:00', 15);
