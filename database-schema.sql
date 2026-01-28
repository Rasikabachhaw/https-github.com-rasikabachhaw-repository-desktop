-- MySQL Database Schema for getnaukri.co Analytics API
-- Run these SQL commands to set up your analytics database

-- Create database
CREATE DATABASE IF NOT EXISTS getnaukri_analytics CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

USE getnaukri_analytics;

-- Table for storing API keys
CREATE TABLE api_keys (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    api_key VARCHAR(64) NOT NULL UNIQUE,
    name VARCHAR(100) NOT NULL,
    active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    expires_at TIMESTAMP NULL,
    INDEX idx_api_key (api_key),
    INDEX idx_user_id (user_id)
);

-- Table for tracking API requests (rate limiting)
CREATE TABLE api_requests (
    id INT AUTO_INCREMENT PRIMARY KEY,
    ip_address VARCHAR(45) NOT NULL,
    endpoint VARCHAR(255) NOT NULL,
    request_time TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    api_key VARCHAR(64),
    INDEX idx_ip_time (ip_address, request_time),
    INDEX idx_api_key_time (api_key, request_time)
);

-- Table for tracking visitors
CREATE TABLE visitors (
    id INT AUTO_INCREMENT PRIMARY KEY,
    visitor_id VARCHAR(64) NOT NULL UNIQUE,
    first_visit_date DATE NOT NULL,
    last_visit_date DATE NOT NULL,
    total_visits INT DEFAULT 1,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_visitor_id (visitor_id),
    INDEX idx_first_visit (first_visit_date)
);

-- Table for tracking page views
CREATE TABLE page_views (
    id INT AUTO_INCREMENT PRIMARY KEY,
    visitor_id VARCHAR(64) NOT NULL,
    page_url VARCHAR(500) NOT NULL,
    referrer VARCHAR(500),
    user_agent TEXT,
    ip_address VARCHAR(45),
    session_id VARCHAR(64),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_visitor (visitor_id),
    INDEX idx_page_url (page_url),
    INDEX idx_created_at (created_at),
    INDEX idx_session (session_id),
    INDEX idx_page_url_date (page_url, created_at)
);

-- Table for tracking sessions
CREATE TABLE sessions (
    id INT AUTO_INCREMENT PRIMARY KEY,
    session_id VARCHAR(64) NOT NULL UNIQUE,
    visitor_id VARCHAR(64) NOT NULL,
    start_time TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    end_time TIMESTAMP NULL,
    page_count INT DEFAULT 1,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_session_id (session_id),
    INDEX idx_visitor_id (visitor_id),
    INDEX idx_start_time (start_time),
    INDEX idx_session_created_at (session_id, created_at)
);

-- Table for detailed page analytics
CREATE TABLE page_analytics (
    id INT AUTO_INCREMENT PRIMARY KEY,
    page_url VARCHAR(500) NOT NULL,
    visitor_id VARCHAR(64) NOT NULL,
    session_id VARCHAR(64) NOT NULL,
    session_duration INT DEFAULT 0, -- in seconds
    scroll_depth INT DEFAULT 0, -- percentage
    clicks INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_page_url (page_url),
    INDEX idx_session_id (session_id),
    INDEX idx_created_at (created_at)
);

-- Insert sample API key for testing
INSERT INTO api_keys (user_id, api_key, name) VALUES 
(1, 'sk_test_1234567890abcdefghijklmnopqrstuvwxyz', 'Desktop Admin Panel');

-- Sample data for testing (optional)
-- Uncomment these lines to insert sample data

/*
-- Sample visitors
INSERT INTO visitors (visitor_id, first_visit_date, last_visit_date) VALUES
('visitor_001', '2024-01-15', '2024-01-21'),
('visitor_002', '2024-01-16', '2024-01-21'),
('visitor_003', '2024-01-17', '2024-01-21');

-- Sample page views
INSERT INTO page_views (visitor_id, page_url, referrer, ip_address, session_id) VALUES
('visitor_001', '/', 'https://google.com', '192.168.1.1', 'sess_001'),
('visitor_001', '/find-jobs', '', '192.168.1.1', 'sess_001'),
('visitor_002', '/', '', '192.168.1.2', 'sess_002'),
('visitor_003', '/about-us', 'https://facebook.com', '192.168.1.3', 'sess_003');

-- Sample sessions
INSERT INTO sessions (session_id, visitor_id, end_time, page_count) VALUES
('sess_001', 'visitor_001', DATE_ADD(NOW(), INTERVAL 300 SECOND), 2),
('sess_002', 'visitor_002', DATE_ADD(NOW(), INTERVAL 120 SECOND), 1),
('sess_003', 'visitor_003', DATE_ADD(NOW(), INTERVAL 180 SECOND), 1);
*/

-- Grant necessary permissions (adjust username as needed)
GRANT SELECT, INSERT, UPDATE ON getnaukri_analytics.* TO 'your_db_user'@'localhost';

FLUSH PRIVILEGES;

-- View for getting daily statistics
CREATE VIEW daily_stats AS
SELECT 
    DATE(created_at) as date,
    COUNT(*) as total_visits,
    COUNT(DISTINCT visitor_id) as unique_visitors,
    COUNT(DISTINCT session_id) as sessions
FROM page_views
GROUP BY DATE(created_at)
ORDER BY date DESC;

-- View for getting page popularity
CREATE VIEW page_popularity AS
SELECT 
    page_url,
    COUNT(*) as visit_count,
    COUNT(DISTINCT visitor_id) as unique_visitors,
    AVG(session_duration) as avg_duration
FROM page_analytics
GROUP BY page_url
ORDER BY visit_count DESC;