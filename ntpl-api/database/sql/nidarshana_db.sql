-- =====================================================================
-- Nidarshan – database schema (MySQL / MariaDB)
-- Equivalent to `php artisan migrate && php artisan db:seed` in ntpl-api.
-- Prefer the artisan commands; use this file only when artisan is unavailable
-- (e.g. import through phpMyAdmin).
--
-- Default admin (DEVELOPMENT ONLY – change the password before production):
--   User ID: admin   Password: Admin@123
-- =====================================================================

CREATE DATABASE IF NOT EXISTS `nidarshana_db` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE `nidarshana_db`;


CREATE TABLE IF NOT EXISTS `contact_us` (
  `id` bigint(20) unsigned NOT NULL AUTO_INCREMENT,
  `full_name` varchar(150) NOT NULL,
  `mobile_no` varchar(15) NOT NULL,
  `email` varchar(150) NOT NULL,
  `service` varchar(150) DEFAULT NULL,
  `location` varchar(150) DEFAULT NULL,
  `message` text NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `contact_us_created_at_index` (`created_at`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
CREATE TABLE IF NOT EXISTS `admin_users` (
  `id` int(10) unsigned NOT NULL AUTO_INCREMENT,
  `name` varchar(150) NOT NULL,
  `username` varchar(100) NOT NULL,
  `email` varchar(150) NOT NULL,
  `phone` varchar(20) DEFAULT NULL,
  `password` varchar(255) NOT NULL,
  `status` tinyint(4) NOT NULL DEFAULT 1 COMMENT '1 = active, 0 = inactive',
  `last_login_at` datetime DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `admin_users_username_unique` (`username`),
  UNIQUE KEY `admin_users_email_unique` (`email`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
CREATE TABLE IF NOT EXISTS `admin_access_tokens` (
  `id` int(10) unsigned NOT NULL AUTO_INCREMENT,
  `admin_user_id` int(10) unsigned NOT NULL,
  `token_hash` char(64) NOT NULL,
  `ip_address` varchar(45) DEFAULT NULL,
  `user_agent` varchar(255) DEFAULT NULL,
  `last_used_at` datetime DEFAULT NULL,
  `expires_at` datetime NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `admin_access_tokens_token_hash_unique` (`token_hash`),
  KEY `admin_access_tokens_admin_user_id_foreign` (`admin_user_id`),
  KEY `admin_access_tokens_expires_at_index` (`expires_at`),
  CONSTRAINT `admin_access_tokens_admin_user_id_foreign` FOREIGN KEY (`admin_user_id`) REFERENCES `admin_users` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;



-- Default administrator (bcrypt hash of "Admin@123"). INSERT IGNORE = no duplicates on re-import.
INSERT IGNORE INTO `admin_users` (`name`, `username`, `email`, `phone`, `password`, `status`, `created_at`, `updated_at`)
VALUES ('Administrator', 'admin', 'admin@example.com', '9999999999',
        '$2y$10$IGdHRgc5D7oxvubjqovBweyckvqtdz9ofyYroh3e0UQbuvRWTGJKq', 1, NOW(), NOW());
