-- ============================================================
-- MERIDIAN TRAVEL — SEED DATA
-- Run after schema.sql
-- Admin password is: Admin@1234  (bcrypt hash below)
-- ============================================================
USE meridian_travel;
-- ─── USERS ───────────────────────────────────────────────────
INSERT INTO users (name, email, password, role) VALUES
('Helena Marsh',     'admin@meridian.travel',  '$2b$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'admin'),
('Renata Souza',     'renata@example.com',     '$2b$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'user'),
('Daniel Osei',      'daniel@example.com',     '$2b$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'user'),
('Priya Nandakumar', 'priya@example.com',      '$2b$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'user'),
('Marco Ferretti',   'marco@example.com',      '$2b$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'user');
-- All seed passwords are: password  (bcrypt of "password")

INSERT INTO admins (user_id, level) VALUES (1, 2);

-- ─── DESTINATIONS ────────────────────────────────────────────
INSERT INTO destinations (code, name, country, category, blurb, image_url, from_price, rating, is_featured) VALUES
('SNT', 'Santorini',    'Greece',      'Beach',    'Whitewashed villages perched above a sunken volcanic caldera.',           'https://picsum.photos/seed/meridian-santorini/800/600',  890.00, 4.9, 1),
('DPS', 'Bali',         'Indonesia',   'Beach',    'Rice terraces, temple ceremonies and reef-lined coastline.',             'https://picsum.photos/seed/meridian-bali/800/600',       760.00, 4.8, 1),
('ZRH', 'Swiss Alps',   'Switzerland', 'Mountain', 'Glacier ridgelines, alpine villages and via ferrata routes.',           'https://picsum.photos/seed/meridian-alps/800/600',      1450.00, 4.9, 1),
('KYO', 'Kyoto',        'Japan',       'Cultural', 'A thousand years of temples, gardens and tea-house ritual.',            'https://picsum.photos/seed/meridian-kyoto/800/600',     1290.00, 4.9, 1),
('RAK', 'Marrakech',    'Morocco',     'Cultural', 'Medina souks, riad courtyards and the edge of the Sahara.',             'https://picsum.photos/seed/meridian-marrakech/800/600',  680.00, 4.7, 0),
('CUZ', 'Sacred Valley','Peru',        'Mountain', 'Inca terraces, cloud forest and the trail to Machu Picchu.',           'https://picsum.photos/seed/meridian-peru/800/600',      1190.00, 4.9, 0),
('MLE', 'Maldives',     'Maldives',    'Beach',    'Overwater villas suspended above a quiet turquoise lagoon.',           'https://picsum.photos/seed/meridian-maldives/800/600',  2100.00, 5.0, 0),
('KEF', 'Iceland',      'Iceland',     'Nature',   'Glacier lagoons, basalt coastline and the aurora overhead.',            'https://picsum.photos/seed/meridian-iceland/800/600',   1340.00, 4.8, 0);

-- ─── TOURS ───────────────────────────────────────────────────
INSERT INTO tours (code, title, destination_id, category, duration_days, group_min, group_max, price, rating, review_count, cover_image, is_new,
  highlights, included, excluded, itinerary) VALUES

('MRD-SNT07', 'Santorini Sunset Escape', 1, 'Honeymoon', 5, 2, 12, 1290.00, 4.9, 184,
  'https://picsum.photos/seed/meridian-santorini-2/900/600', 0,
  '["Private caldera-view suite","Sunset catamaran sail","Volcanic wine tasting"]',
  '["4 nights in a caldera-view suite","Daily breakfast","Sunset catamaran sail","Airport transfers"]',
  '["International flights","Travel insurance","Optional excursions"]',
  '[{"day":"Day 1","title":"Arrival & welcome dinner","desc":"Transfer to your caldera-view suite, welcome dinner overlooking the sunset."},{"day":"Day 2","title":"Oia & sunset sailing","desc":"Morning in Oia lanes, afternoon catamaran sail along the caldera."},{"day":"Day 3","title":"Wine country & volcanic beaches","desc":"Santo Wines tasting, afternoon at Perissa black-sand beach."},{"day":"Day 4","title":"Free day","desc":"Open day for spa, diving, or simply staying still."},{"day":"Day 5","title":"Departure","desc":"Morning at leisure, transfer to the airport."}]'
),

('MRD-DPS14', 'Bali Jungle & Temple Trail', 2, 'Cultural', 7, 4, 14, 990.00, 4.8, 256,
  'https://picsum.photos/seed/meridian-bali-2/900/600', 0,
  '["Sunrise rice-terrace trek","Water purification ceremony","Private cooking class"]',
  '["6 nights mixed jungle & coast stays","Daily breakfast","All listed excursions","Airport transfers"]',
  '["International flights","Travel insurance","Alcoholic beverages"]',
  '[{"day":"Day 1","title":"Arrival in Ubud","desc":"Welcome ceremony and an evening in the heart of Ubud."},{"day":"Day 2","title":"Rice terraces & waterfalls","desc":"Sunrise trek through Tegallalang, afternoon waterfall swim."},{"day":"Day 3","title":"Temple route","desc":"Tirta Empul purification ritual and Besakih mother temple."},{"day":"Day 4-5","title":"Coast & surf","desc":"Relocate to Uluwatu for beach time and a beginner surf lesson."},{"day":"Day 6","title":"Market & cooking class","desc":"Local market visit followed by hands-on Balinese cooking class."},{"day":"Day 7","title":"Departure","desc":"Final breakfast and transfer to the airport."}]'
),

('MRD-ZRH09', 'Alpine Summit Trek', 3, 'Adventure', 6, 6, 12, 1890.00, 4.9, 132,
  'https://picsum.photos/seed/meridian-alps-2/900/600', 1,
  '["Certified mountain guide","Glacier crossing","Summit celebration dinner"]',
  '["5 nights hut & hotel mix","Certified guide & safety gear","Breakfast & trail lunches","Airport transfers"]',
  '["International flights","Travel insurance","Personal climbing gear"]',
  '[{"day":"Day 1","title":"Arrival in Zermatt","desc":"Gear check and briefing with your mountain guide."},{"day":"Day 2","title":"Acclimatization hike","desc":"Ridge walk to altitude, technique refresher on rope work."},{"day":"Day 3","title":"Ascent to base camp","desc":"Move up to the high hut ahead of the summit attempt."},{"day":"Day 4","title":"Summit attempt","desc":"Early start for the push to the summit, weather dependent."},{"day":"Day 5","title":"Descent & dinner","desc":"Descend to the village, celebration dinner in the evening."},{"day":"Day 6","title":"Departure","desc":"Morning at leisure, transfer to Zurich."}]'
),

('MRD-KYO11', 'Kyoto Heritage Walk', 4, 'Cultural', 6, 4, 16, 1650.00, 4.9, 201,
  'https://picsum.photos/seed/meridian-kyoto-2/900/600', 0,
  '["Private tea ceremony","Bamboo grove at dawn","Nara day trip"]',
  '["5 nights in a heritage ryokan","Daily breakfast","All listed excursions","Airport transfers"]',
  '["International flights","Travel insurance","Lunches & dinners (except noted)"]',
  '[{"day":"Day 1","title":"Arrival & Gion walk","desc":"Evening walk through the lantern-lit lanes of Gion."},{"day":"Day 2","title":"Fushimi Inari & tea ceremony","desc":"Morning at the torii gates, afternoon tea ceremony."},{"day":"Day 3","title":"Arashiyama","desc":"Dawn visit to the bamboo grove and a moss-garden temple."},{"day":"Day 4","title":"Nara day trip","desc":"Day trip to Nara deer park and ancient temple halls."},{"day":"Day 5","title":"Kaiseki cooking class","desc":"Hands-on class in traditional multi-course cooking."},{"day":"Day 6","title":"Departure","desc":"Final morning at leisure, transfer to the airport."}]'
),

('MRD-RAK05', 'Sahara & Medina Discovery', 5, 'Budget', 5, 4, 14, 880.00, 4.7, 167,
  'https://picsum.photos/seed/meridian-marrakech-2/900/600', 0,
  '["Overnight desert camp","Camel trek at dusk","Riad cooking class"]',
  '["4 nights riad & desert camp","Daily breakfast","Desert transport & camel trek","Airport transfers"]',
  '["International flights","Travel insurance","Optional spa treatments"]',
  '[{"day":"Day 1","title":"Arrival & medina orientation","desc":"Welcome tea and a guided first walk through the medina."},{"day":"Day 2","title":"Souks & palaces","desc":"Bahia Palace, the souks, and an evening cooking class."},{"day":"Day 3","title":"Into the desert","desc":"Drive across the Atlas Mountains toward the dunes."},{"day":"Day 4","title":"Camel trek & camp","desc":"Sunset camel trek to an overnight Berber-style camp."},{"day":"Day 5","title":"Return & departure","desc":"Drive back to Marrakech and transfer to the airport."}]'
),

('MRD-CUZ22', 'Sacred Valley & Machu Picchu', 6, 'Adventure', 8, 6, 12, 2190.00, 4.9, 298,
  'https://picsum.photos/seed/meridian-peru-2/900/600', 1,
  '["Classic four-day Inca Trail","Sunrise at Machu Picchu","Sacred Valley markets"]',
  '["7 nights hotel & trail camps","Trekking permits & porters","All trail meals","Airport transfers"]',
  '["International flights","Travel insurance","Sleeping bag rental"]',
  '[{"day":"Day 1","title":"Arrival in Cusco","desc":"Acclimatization day at altitude, easy walking only."},{"day":"Day 2","title":"Sacred Valley villages","desc":"Pisac market and the weaving villages of the valley."},{"day":"Day 3","title":"Ollantaytambo","desc":"Inca terraces and fortress ruins before the trailhead."},{"day":"Day 4-6","title":"Inca Trail trek","desc":"Three days on the trail through cloud forest and high passes."},{"day":"Day 7","title":"Machu Picchu sunrise","desc":"Arrive through the Sun Gate at first light."},{"day":"Day 8","title":"Return & departure","desc":"Train back to Cusco, transfer to the airport."}]'
),

('MRD-MLE03', 'Maldives Overwater Retreat', 7, 'Luxury', 5, 2, 10, 3290.00, 5.0, 96,
  'https://picsum.photos/seed/meridian-maldives-2/900/600', 0,
  '["Private overwater villa","Sunset dolphin cruise","In-villa spa treatment"]',
  '["4 nights in an overwater villa","Breakfast & dinner daily","Snorkel & dolphin cruise","Speedboat transfers"]',
  '["International flights","Travel insurance","Additional spa treatments"]',
  '[{"day":"Day 1","title":"Arrival & villa check-in","desc":"Speedboat transfer to your overwater villa, evening at leisure."},{"day":"Day 2","title":"House reef snorkel","desc":"Guided snorkel excursion along the resort house reef."},{"day":"Day 3","title":"Dolphin cruise & spa","desc":"Sunset dolphin cruise followed by an in-villa spa treatment."},{"day":"Day 4","title":"Free day","desc":"Open day for diving, paddleboarding, or doing nothing at all."},{"day":"Day 5","title":"Departure","desc":"Final breakfast over the lagoon, speedboat to the airport."}]'
),

('MRD-KEF18', 'Ring Road & Northern Lights', 8, 'Family', 6, 4, 16, 1990.00, 4.8, 144,
  'https://picsum.photos/seed/meridian-iceland-2/900/600', 0,
  '["Glacier lagoon boat trip","Ice cave exploration","Northern lights hunt"]',
  '["5 nights hotel mix along the route","Daily breakfast","All listed excursions","Airport transfers"]',
  '["International flights","Travel insurance","Ice cave gear rental"]',
  '[{"day":"Day 1","title":"Arrival & Golden Circle","desc":"Geysir, Gullfoss waterfall and the rift valley at Thingvellir."},{"day":"Day 2","title":"South coast","desc":"Waterfalls at Seljalandsfoss and Skogafoss, black-sand beach."},{"day":"Day 3","title":"Glacier lagoon","desc":"Boat trip among icebergs at Jokulsarlon, ice cave entry."},{"day":"Day 4","title":"Northern lights hunt","desc":"Evening drive away from city lights to track the aurora."},{"day":"Day 5","title":"Blue Lagoon & Reykjavik","desc":"Geothermal spa, afternoon free in Reykjavik."},{"day":"Day 6","title":"Departure","desc":"Final morning at leisure, transfer to the airport."}]'
);

-- ─── TOUR IMAGES ─────────────────────────────────────────────
INSERT INTO tour_images (tour_id, url, alt, sort_order) VALUES
(1, 'https://picsum.photos/seed/meridian-santorini-2/900/600',   'Caldera at sunset',        0),
(1, 'https://picsum.photos/seed/meridian-santorini/800/600',     'Oia village',               1),
(1, 'https://picsum.photos/seed/meridian-santorini-3/800/600',   'Wine tasting terrace',      2),
(2, 'https://picsum.photos/seed/meridian-bali-2/900/600',        'Rice terrace sunrise',      0),
(2, 'https://picsum.photos/seed/meridian-bali/800/600',          'Temple ceremony',           1),
(3, 'https://picsum.photos/seed/meridian-alps-2/900/600',        'Summit ridge',              0),
(3, 'https://picsum.photos/seed/meridian-alps/800/600',          'Alpine village',            1),
(4, 'https://picsum.photos/seed/meridian-kyoto-2/900/600',       'Fushimi Inari torii gates', 0),
(4, 'https://picsum.photos/seed/meridian-kyoto/800/600',         'Bamboo grove',              1),
(5, 'https://picsum.photos/seed/meridian-marrakech-2/900/600',   'Sahara dunes',              0),
(5, 'https://picsum.photos/seed/meridian-marrakech/800/600',     'Medina souk',               1),
(6, 'https://picsum.photos/seed/meridian-peru-2/900/600',        'Machu Picchu sunrise',      0),
(6, 'https://picsum.photos/seed/meridian-peru/800/600',          'Inca Trail cloud forest',   1),
(7, 'https://picsum.photos/seed/meridian-maldives-2/900/600',    'Overwater villa',           0),
(7, 'https://picsum.photos/seed/meridian-maldives/800/600',      'House reef snorkel',        1),
(8, 'https://picsum.photos/seed/meridian-iceland-2/900/600',     'Northern lights',           0),
(8, 'https://picsum.photos/seed/meridian-iceland/800/600',       'Glacier lagoon',            1);

-- ─── TOUR SCHEDULES ──────────────────────────────────────────
INSERT INTO tour_schedules (tour_id, depart_date, seats_total, seats_taken) VALUES
(1, '2026-07-12', 12,  3),
(1, '2026-08-09', 12,  7),
(1, '2026-09-06', 12,  0),
(2, '2026-07-05', 14,  5),
(2, '2026-08-16', 14, 10),
(2, '2026-10-04', 14,  2),
(3, '2026-07-20', 12,  6),
(3, '2026-08-03', 12, 12),
(3, '2026-09-14', 12,  0),
(4, '2026-09-21', 16,  8),
(4, '2026-10-19', 16,  3),
(4, '2026-11-09', 16,  0),
(5, '2026-07-27', 14,  4),
(5, '2026-09-28', 14,  2),
(5, '2026-11-02', 14,  0),
(6, '2026-06-14', 12,  9),
(6, '2026-08-23', 12,  5),
(6, '2027-05-09', 12,  0),
(7, '2026-12-05', 10,  2),
(7, '2027-01-16', 10,  0),
(7, '2027-02-13', 10,  0),
(8, '2026-10-11', 16,  7),
(8, '2026-11-22', 16,  3),
(8, '2027-01-31', 16,  0);

-- ─── REVIEWS ─────────────────────────────────────────────────
INSERT INTO reviews (user_id, tour_id, rating, body, status) VALUES
(2, 6, 5, 'Our guide knew every switchback by name. By the Sun Gate I had forgotten my legs were tired.', 'approved'),
(3, 3, 5, 'I had never roped up before this trip. The guide made the exposure feel manageable, never reckless.', 'approved'),
(4, 4, 5, 'The tea ceremony alone justified the trip. Everything after it felt like a bonus.', 'approved'),
(5, 1, 4, 'Booked it for an anniversary, returned already planning the next one.', 'approved'),
(2, 2, 5, 'The purification ceremony at Tirta Empul was something I will never forget.', 'approved'),
(3, 8, 5, 'We saw the lights on night two. Standing in a field in Iceland at midnight, completely silent.', 'approved');

-- ─── BLOG POSTS ──────────────────────────────────────────────
INSERT INTO blog_posts (slug, title, category, excerpt, body, cover_image, author_id, read_time, is_published, published_at) VALUES

('packing-for-altitude-cusco-machu-picchu',
 'Packing for altitude: a Cusco-to-Machu Picchu checklist',
 'Trip prep',
 'What actually earns a spot in your daypack once you have crossed 3,400 metres.',
 '<p>The first rule of packing for altitude is the same as the first rule of trekking: weight is the enemy. Every gram you add below sea level becomes two grams above 3,000 metres, or at least that is how it feels by day three on the trail.</p><p>Here is what we actually recommend based on a decade of running this route.</p><h2>The essentials</h2><ul><li>Merino base layers (two, maximum)</li><li>A wind-proof shell — not rain-proof, wind-proof</li><li>Trekking poles, if your knees have opinions</li><li>Diamox, if your doctor agrees</li></ul>',
 'https://picsum.photos/seed/meridian-blog-1/800/500',
 1, 6, 1, '2026-04-10 09:00:00'),

('quiet-hour-kyoto-temples',
 'The quiet hour in Kyoto''s temples',
 'Guides',
 'Why the first ninety minutes after opening change the entire visit.',
 '<p>Most of Kyoto''s major temples open at 8am or 9am. Most group tours arrive at 10am. That gap is yours.</p><p>At Fushimi Inari at 7:30am in October, you will share the lower torii gates with commuters cycling to work and a handful of solo travelers who read the same tip. By 9:30am, the first tour buses will have arrived.</p>',
 'https://picsum.photos/seed/meridian-blog-2/800/500',
 1, 4, 1, '2026-04-24 09:00:00'),

('santorini-wine-list',
 'Reading a Santorini wine list like a local',
 'Guides',
 'Assyrtiko, Vinsanto, and the volcanic soil that explains both.',
 '<p>Santorini''s wines are unlike anything produced on the Greek mainland, and the reason is entirely geological. The island sits in the crater of an ancient caldera, and the volcanic soil is so mineral-rich and so dry that the vines have learned to survive almost without irrigation.</p>',
 'https://picsum.photos/seed/meridian-blog-3/800/500',
 1, 5, 1, '2026-05-08 09:00:00'),

('three-desert-camps-sahara-compared',
 'Three desert camps in the Sahara, compared',
 'Trip prep',
 'Berber camps range from rustic to plush. Here is what actually differs.',
 '<p>The word camp covers a lot of ground in the Moroccan Sahara. We have stayed in everything from a hand-stitched wool tent with a roll mat on the sand to a permanent glamping installation with private bathrooms and heated floors.</p>',
 'https://picsum.photos/seed/meridian-blog-4/800/500',
 1, 7, 1, '2026-05-22 09:00:00'),

('northern-lights-iceland-when-to-chase',
 'When to chase the northern lights in Iceland',
 'News',
 'Solar activity is climbing this cycle. Here is what that means for visibility.',
 '<p>We are currently in Solar Cycle 25, which reached its predicted maximum in late 2025. That means aurora activity is elevated this year and is expected to remain high through 2026 before gradually declining.</p>',
 'https://picsum.photos/seed/meridian-blog-5/800/500',
 1, 5, 1, '2026-06-05 09:00:00'),

('history-overwater-villa',
 'A short history of the overwater villa',
 'News',
 'How a 1970s French Polynesian experiment became a Maldives staple.',
 '<p>The overwater bungalow was invented in Bora Bora in 1968, by three American entrepreneurs who had run out of beachfront land at their new resort. The solution they reached — building out over the lagoon on stilts — was partly pragmatic and partly desperate.</p>',
 'https://picsum.photos/seed/meridian-blog-6/800/500',
 1, 6, 1, '2026-06-12 09:00:00');

-- ─── NEWSLETTER SUBSCRIBERS ──────────────────────────────────
INSERT INTO newsletter (email) VALUES
('early@example.com'),
('traveler@example.com'),
('wanderer@example.com');
