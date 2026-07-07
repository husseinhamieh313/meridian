-- ============================================================
-- MERIDIAN TRAVEL — DATABASE SCHEMA
-- MySQL 8+
-- Run this file first, then seed.sql
-- ============================================================
USE meridian_travel;
SET FOREIGN_KEY_CHECKS = 0;

DROP TABLE IF EXISTS newsletter;
DROP TABLE IF EXISTS contacts;
DROP TABLE IF EXISTS wishlist;
DROP TABLE IF EXISTS reviews;
DROP TABLE IF EXISTS booking_travelers;
DROP TABLE IF EXISTS bookings;
DROP TABLE IF EXISTS tour_schedules;
DROP TABLE IF EXISTS tour_images;
DROP TABLE IF EXISTS tours;
DROP TABLE IF EXISTS destinations;
DROP TABLE IF EXISTS blog_posts;
DROP TABLE IF EXISTS users;
DROP TABLE IF EXISTS admins;

SET FOREIGN_KEY_CHECKS = 1;

-- ─── USERS ───────────────────────────────────────────────────
CREATE TABLE users (
  id          INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  name        VARCHAR(120)        NOT NULL,
  email       VARCHAR(180)        NOT NULL UNIQUE,
  password    VARCHAR(255)        NOT NULL,  -- bcrypt hash
  phone       VARCHAR(30),
  avatar_url  VARCHAR(500),
  role        ENUM('user','admin') NOT NULL DEFAULT 'user',
  created_at  TIMESTAMP           NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at  TIMESTAMP           NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- ─── ADMINS (separate credential store) ──────────────────────
CREATE TABLE admins (
  id          INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  user_id     INT UNSIGNED NOT NULL UNIQUE,
  level       TINYINT UNSIGNED NOT NULL DEFAULT 1,  -- 1 = standard, 2 = super
  CONSTRAINT fk_admin_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- ─── DESTINATIONS ────────────────────────────────────────────
CREATE TABLE destinations (
  id          INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  code        CHAR(3)             NOT NULL UNIQUE,  -- IATA-style, e.g. SNT
  name        VARCHAR(120)        NOT NULL,
  country     VARCHAR(100)        NOT NULL,
  category    ENUM('Beach','Mountain','Cultural','Nature','City') NOT NULL,
  blurb       TEXT,
  image_url   VARCHAR(500),
  from_price  DECIMAL(10,2)       NOT NULL DEFAULT 0,
  rating      DECIMAL(3,2)        NOT NULL DEFAULT 0,
  is_featured TINYINT(1)          NOT NULL DEFAULT 0,
  created_at  TIMESTAMP           NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- ─── TOURS ───────────────────────────────────────────────────
CREATE TABLE tours (
  id             INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  code           VARCHAR(20)         NOT NULL UNIQUE,
  title          VARCHAR(200)        NOT NULL,
  destination_id INT UNSIGNED        NOT NULL,
  category       ENUM('Adventure','Luxury','Family','Honeymoon','Cultural','Budget') NOT NULL,
  duration_days  TINYINT UNSIGNED    NOT NULL,
  group_min      TINYINT UNSIGNED    NOT NULL DEFAULT 2,
  group_max      TINYINT UNSIGNED    NOT NULL DEFAULT 16,
  price          DECIMAL(10,2)       NOT NULL,
  rating         DECIMAL(3,2)        NOT NULL DEFAULT 0,
  review_count   INT UNSIGNED        NOT NULL DEFAULT 0,
  highlights     JSON,               -- ["item","item"]
  included       JSON,
  excluded       JSON,
  itinerary      JSON,               -- [{"day":"Day 1","title":"...","desc":"..."}]
  cover_image    VARCHAR(500),
  is_new         TINYINT(1)          NOT NULL DEFAULT 0,
  is_active      TINYINT(1)          NOT NULL DEFAULT 1,
  created_at     TIMESTAMP           NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at     TIMESTAMP           NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_tour_dest FOREIGN KEY (destination_id) REFERENCES destinations(id) ON DELETE RESTRICT
);

-- ─── TOUR IMAGES ─────────────────────────────────────────────
CREATE TABLE tour_images (
  id        INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  tour_id   INT UNSIGNED NOT NULL,
  url       VARCHAR(500) NOT NULL,
  alt       VARCHAR(200),
  sort_order TINYINT UNSIGNED NOT NULL DEFAULT 0,
  CONSTRAINT fk_timg_tour FOREIGN KEY (tour_id) REFERENCES tours(id) ON DELETE CASCADE
);

-- ─── TOUR SCHEDULES (departure dates) ────────────────────────
CREATE TABLE tour_schedules (
  id           INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  tour_id      INT UNSIGNED NOT NULL,
  depart_date  DATE         NOT NULL,
  seats_total  TINYINT UNSIGNED NOT NULL DEFAULT 14,
  seats_taken  TINYINT UNSIGNED NOT NULL DEFAULT 0,
  price_override DECIMAL(10,2),   -- NULL = use tour.price
  CONSTRAINT fk_tsched_tour FOREIGN KEY (tour_id) REFERENCES tours(id) ON DELETE CASCADE,
  UNIQUE KEY uq_tour_date (tour_id, depart_date)
);

-- ─── BOOKINGS ────────────────────────────────────────────────
CREATE TABLE bookings (
  id             INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  reference      VARCHAR(20)  NOT NULL UNIQUE,  -- e.g. MRD-A3B8C2
  user_id        INT UNSIGNED NOT NULL,
  tour_id        INT UNSIGNED NOT NULL,
  schedule_id    INT UNSIGNED NOT NULL,
  travelers      TINYINT UNSIGNED NOT NULL DEFAULT 1,
  unit_price     DECIMAL(10,2) NOT NULL,
  total_price    DECIMAL(10,2) NOT NULL,
  status         ENUM('pending','confirmed','cancelled') NOT NULL DEFAULT 'pending',
  special_notes  TEXT,
  created_at     TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at     TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_bk_user   FOREIGN KEY (user_id)    REFERENCES users(id)          ON DELETE RESTRICT,
  CONSTRAINT fk_bk_tour   FOREIGN KEY (tour_id)    REFERENCES tours(id)          ON DELETE RESTRICT,
  CONSTRAINT fk_bk_sched  FOREIGN KEY (schedule_id) REFERENCES tour_schedules(id) ON DELETE RESTRICT
);

-- ─── REVIEWS ─────────────────────────────────────────────────
CREATE TABLE reviews (
  id          INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  user_id     INT UNSIGNED NOT NULL,
  tour_id     INT UNSIGNED NOT NULL,
  booking_id  INT UNSIGNED,
  rating      TINYINT UNSIGNED NOT NULL CHECK (rating BETWEEN 1 AND 5),
  body        TEXT NOT NULL,
  status      ENUM('pending','approved','rejected') NOT NULL DEFAULT 'pending',
  created_at  TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_rv_user    FOREIGN KEY (user_id)   REFERENCES users(id)    ON DELETE CASCADE,
  CONSTRAINT fk_rv_tour    FOREIGN KEY (tour_id)   REFERENCES tours(id)    ON DELETE CASCADE,
  CONSTRAINT fk_rv_booking FOREIGN KEY (booking_id) REFERENCES bookings(id) ON DELETE SET NULL
);

-- ─── WISHLIST ────────────────────────────────────────────────
CREATE TABLE wishlist (
  user_id  INT UNSIGNED NOT NULL,
  tour_id  INT UNSIGNED NOT NULL,
  added_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (user_id, tour_id),
  CONSTRAINT fk_wl_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  CONSTRAINT fk_wl_tour FOREIGN KEY (tour_id) REFERENCES tours(id) ON DELETE CASCADE
);

-- ─── BLOG POSTS ──────────────────────────────────────────────
CREATE TABLE blog_posts (
  id           INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  slug         VARCHAR(200) NOT NULL UNIQUE,
  title        VARCHAR(300) NOT NULL,
  category     ENUM('Trip prep','Guides','News') NOT NULL DEFAULT 'Guides',
  excerpt      TEXT,
  body         LONGTEXT,
  cover_image  VARCHAR(500),
  author_id    INT UNSIGNED,
  read_time    TINYINT UNSIGNED NOT NULL DEFAULT 5,  -- minutes
  is_published TINYINT(1) NOT NULL DEFAULT 0,
  published_at TIMESTAMP,
  created_at   TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at   TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_blog_author FOREIGN KEY (author_id) REFERENCES users(id) ON DELETE SET NULL
);

-- ─── CONTACTS ────────────────────────────────────────────────
CREATE TABLE contacts (
  id         INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  name       VARCHAR(120) NOT NULL,
  email      VARCHAR(180) NOT NULL,
  subject    VARCHAR(300),
  message    TEXT NOT NULL,
  status     ENUM('new','read','replied') NOT NULL DEFAULT 'new',
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- ─── NEWSLETTER ──────────────────────────────────────────────
CREATE TABLE newsletter (
  id         INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  email      VARCHAR(180) NOT NULL UNIQUE,
  subscribed_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  is_active  TINYINT(1) NOT NULL DEFAULT 1
);

-- ─── INDEXES ─────────────────────────────────────────────────
CREATE INDEX idx_tours_dest     ON tours(destination_id);
CREATE INDEX idx_tours_cat      ON tours(category);
CREATE INDEX idx_tours_active   ON tours(is_active);
CREATE INDEX idx_sched_tour     ON tour_schedules(tour_id);
CREATE INDEX idx_sched_date     ON tour_schedules(depart_date);
CREATE INDEX idx_bookings_user  ON bookings(user_id);
CREATE INDEX idx_bookings_tour  ON bookings(tour_id);
CREATE INDEX idx_bookings_ref   ON bookings(reference);
CREATE INDEX idx_reviews_tour   ON reviews(tour_id);
CREATE INDEX idx_reviews_status ON reviews(status);
CREATE INDEX idx_blog_slug      ON blog_posts(slug);
CREATE INDEX idx_blog_cat       ON blog_posts(category);
CREATE INDEX idx_blog_pub       ON blog_posts(is_published, published_at);
