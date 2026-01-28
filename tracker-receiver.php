<?php
/**
 * Analytics Tracker Receiver
 * 
 * Receives tracking data from the JavaScript tracker
 * Place this at: https://getnaukri.co/api/tracker
 */

header("Access-Control-Allow-Origin: https://getnaukri.co");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");

// Handle preflight requests
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

// Only accept POST requests
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['error' => 'Method not allowed']);
    exit();
}

// Database configuration
require_once 'config/database.php'; // Adjust path as needed

try {
    // Get raw POST data
    $input = file_get_contents('php://input');
    $data = json_decode($input, true);
    
    if (!$data || !isset($data['event'])) {
        throw new Exception('Invalid data format');
    }
    
    // Validate required fields
    $requiredFields = ['visitorId', 'sessionId', 'timestamp'];
    foreach ($requiredFields as $field) {
        if (!isset($data[$field])) {
            throw new Exception("Missing required field: $field");
        }
    }
    
    // Process different event types
    switch ($data['event']) {
        case 'pageview':
            processPageView($pdo, $data);
            break;
            
        case 'scroll':
            processScrollEvent($pdo, $data);
            break;
            
        case 'click':
            processClickEvent($pdo, $data);
            break;
            
        case 'form_submit':
            processFormSubmit($pdo, $data);
            break;
            
        case 'session_end':
            processSessionEnd($pdo, $data);
            break;
            
        case 'conversion':
            processConversion($pdo, $data);
            break;
            
        default:
            // Handle custom events
            processCustomEvent($pdo, $data);
            break;
    }
    
    // Success response
    http_response_code(200);
    echo json_encode(['success' => true]);
    
} catch (Exception $e) {
    error_log("Analytics tracking error: " . $e->getMessage());
    http_response_code(400);
    echo json_encode([
        'error' => 'Bad request',
        'message' => $e->getMessage()
    ]);
}

/**
 * Process page view event
 */
function processPageView($pdo, $data) {
    $stmt = $pdo->prepare("
        INSERT INTO page_views (
            visitor_id, page_url, referrer, user_agent, ip_address, session_id, created_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?)
    ");
    
    $stmt->execute([
        $data['visitorId'],
        $data['page']['path'],
        $data['page']['referrer'] ?? '',
        $data['device']['userAgent'] ?? '',
        $_SERVER['REMOTE_ADDR'] ?? '',
        $data['sessionId'],
        $data['timestamp']
    ]);
    
    // Update visitor record
    updateVisitorRecord($pdo, $data['visitorId']);
    
    // Update session record
    updateSessionRecord($pdo, $data['sessionId']);
}

/**
 * Process scroll depth event
 */
function processScrollEvent($pdo, $data) {
    // Store scroll depth data
    $stmt = $pdo->prepare("
        INSERT INTO page_analytics (
            page_url, visitor_id, session_id, scroll_depth, created_at
        ) VALUES (?, ?, ?, ?, ?)
    ");
    
    $stmt->execute([
        $data['pageUrl'],
        $data['visitorId'],
        $data['sessionId'],
        $data['scrollDepth'],
        $data['timestamp']
    ]);
}

/**
 * Process click event
 */
function processClickEvent($pdo, $data) {
    // Store click data
    $stmt = $pdo->prepare("
        INSERT INTO page_analytics (
            page_url, visitor_id, session_id, clicks, created_at
        ) VALUES (?, ?, ?, 1, ?)
    ");
    
    $stmt->execute([
        $data['pageUrl'],
        $data['visitorId'],
        $data['sessionId'],
        $data['timestamp']
    ]);
}

/**
 * Process form submission event
 */
function processFormSubmit($pdo, $data) {
    // Store form submission data
    $stmt = $pdo->prepare("
        INSERT INTO form_submissions (
            form_id, form_name, visitor_id, session_id, page_url, created_at
        ) VALUES (?, ?, ?, ?, ?, ?)
    ");
    
    $stmt->execute([
        $data['form']['id'] ?? '',
        $data['form']['name'] ?? '',
        $data['visitorId'],
        $data['sessionId'],
        $data['pageUrl'],
        $data['timestamp']
    ]);
}

/**
 * Process session end event
 */
function processSessionEnd($pdo, $data) {
    // Update session duration
    $stmt = $pdo->prepare("
        UPDATE sessions 
        SET end_time = ?, page_count = page_count + 1
        WHERE session_id = ?
    ");
    
    $stmt->execute([
        $data['timestamp'],
        $data['sessionId']
    ]);
    
    // Update page analytics with session duration
    $stmt = $pdo->prepare("
        UPDATE page_analytics 
        SET session_duration = ?
        WHERE session_id = ? AND page_url = ?
        ORDER BY created_at DESC LIMIT 1
    ");
    
    $stmt->execute([
        $data['duration'],
        $data['sessionId'],
        $data['pageUrl']
    ]);
}

/**
 * Process conversion event
 */
function processConversion($pdo, $data) {
    // Store conversion data
    $stmt = $pdo->prepare("
        INSERT INTO conversions (
            visitor_id, session_id, conversion_type, value, page_url, created_at
        ) VALUES (?, ?, ?, ?, ?, ?)
    ");
    
    $stmt->execute([
        $data['visitorId'],
        $data['sessionId'],
        $data['data']['type'] ?? '',
        $data['data']['value'] ?? 0,
        $data['pageUrl'],
        $data['timestamp']
    ]);
}

/**
 * Process custom events
 */
function processCustomEvent($pdo, $data) {
    // Store custom event data
    $stmt = $pdo->prepare("
        INSERT INTO custom_events (
            event_name, visitor_id, session_id, event_data, page_url, created_at
        ) VALUES (?, ?, ?, ?, ?, ?)
    ");
    
    $stmt->execute([
        $data['event'],
        $data['visitorId'],
        $data['sessionId'],
        json_encode($data['data'] ?? []),
        $data['pageUrl'],
        $data['timestamp']
    ]);
}

/**
 * Update or create visitor record
 */
function updateVisitorRecord($pdo, $visitorId) {
    // Check if visitor exists
    $stmt = $pdo->prepare("SELECT id FROM visitors WHERE visitor_id = ?");
    $stmt->execute([$visitorId]);
    
    if ($stmt->fetch()) {
        // Update existing visitor
        $stmt = $pdo->prepare("
            UPDATE visitors 
            SET last_visit_date = CURDATE(), total_visits = total_visits + 1, updated_at = NOW()
            WHERE visitor_id = ?
        ");
        $stmt->execute([$visitorId]);
    } else {
        // Create new visitor
        $stmt = $pdo->prepare("
            INSERT INTO visitors (visitor_id, first_visit_date, last_visit_date)
            VALUES (?, CURDATE(), CURDATE())
        ");
        $stmt->execute([$visitorId]);
    }
}

/**
 * Update or create session record
 */
function updateSessionRecord($pdo, $sessionId) {
    // Check if session exists
    $stmt = $pdo->prepare("SELECT id FROM sessions WHERE session_id = ?");
    $stmt->execute([$sessionId]);
    
    if (!$stmt->fetch()) {
        // Create new session
        $stmt = $pdo->prepare("
            INSERT INTO sessions (session_id, visitor_id, start_time)
            VALUES (?, ?, NOW())
        ");
        $stmt->execute([$sessionId, getVisitorIdFromSession($sessionId)]);
    }
}

/**
 * Helper function to get visitor ID from session
 */
function getVisitorIdFromSession($sessionId) {
    // This would typically be stored in the session data
    // For simplicity, we'll return a placeholder
    // In practice, you'd want to store visitor_id with session data
    return 'unknown';
}