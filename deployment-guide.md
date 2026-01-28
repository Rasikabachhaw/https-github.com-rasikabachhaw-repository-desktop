# Deployment Guide: Connecting Desktop Admin to getnaukri.co

## Overview
This guide will help you deploy the analytics API and tracking system to connect your desktop admin panel to your getnaukri.co website.

## Prerequisites
- Access to your getnaukri.co website files and database
- PHP 7.4+ with PDO MySQL extension
- MySQL database access
- SSL certificate (HTTPS required)

## Step-by-Step Deployment

### 1. Database Setup

1. **Connect to your MySQL database**
   ```bash
   mysql -u your_username -p
   ```

2. **Run the database schema**
   ```sql
   SOURCE /path/to/database-schema.sql;
   ```

3. **Verify tables were created**
   ```sql
   USE getnaukri_analytics;
   SHOW TABLES;
   ```

### 2. API Implementation

1. **Upload API files to your server**
   ```
   /public_html/api/analytics.php          # Main API endpoint
   /public_html/api/tracker.php            # Tracker receiver
   /public_html/config/database.php        # Database configuration
   ```

2. **Configure database connection**
   
   Create `/public_html/config/database.php`:
   ```php
   <?php
   // Database configuration
   define('DB_HOST', 'localhost');
   define('DB_NAME', 'getnaukri_analytics');
   define('DB_USER', 'your_database_username');
   define('DB_PASS', 'your_database_password');
   
   try {
       $pdo = new PDO(
           "mysql:host=" . DB_HOST . ";dbname=" . DB_NAME . ";charset=utf8mb4",
           DB_USER,
           DB_PASS,
           [
               PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
               PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC
           ]
       );
   } catch (PDOException $e) {
       error_log("Database connection failed: " . $e->getMessage());
       die("Database connection error");
   }
   ?>
   ```

3. **Set up URL rewriting** (Apache)

   Add to `.htaccess` in your API directory:
   ```apache
   RewriteEngine On
   RewriteCond %{REQUEST_FILENAME} !-f
   RewriteCond %{REQUEST_FILENAME} !-d
   RewriteRule ^([^/]+)$ analytics.php?endpoint=$1 [QSA,L]
   ```

### 3. Website Tracking Implementation

1. **Add the analytics tracker to your website**

   Add this to your website's HTML before closing `</body>` tag:
   ```html
   <script src="https://getnaukri.co/js/analytics-tracker.js"></script>
   ```

2. **Or inline the tracker code** in your main template:
   ```html
   <script>
   // Paste the contents of analytics-tracker.js here
   </script>
   ```

### 4. API Security Configuration

1. **Generate production API key**
   ```sql
   INSERT INTO api_keys (user_id, api_key, name) VALUES 
   (1, 'sk_live_your_production_api_key_here', 'Production Desktop Admin');
   ```

2. **Restrict API access** (in analytics.php):
   ```php
   // Add IP restriction for extra security
   $allowedIPs = ['your_desktop_ip_address'];
   if (!in_array($_SERVER['REMOTE_ADDR'], $allowedIPs)) {
       http_response_code(403);
       die('Access denied');
   }
   ```

### 5. Testing the Integration

1. **Test API endpoints**
   ```bash
   # Health check
   curl -H "X-API-Key: sk_test_1234567890abcdefghijklmnopqrstuvwxyz" \
        https://getnaukri.co/api/health
   
   # Get stats
   curl -H "X-API-Key: sk_test_1234567890abcdefghijklmnopqrstuvwxyz" \
        https://getnaukri.co/api/analytics/stats
   ```

2. **Test from desktop admin panel**
   - Open your desktop app
   - Go to API Settings
   - Enter your API key
   - Click "Test Connection"

### 6. Production Deployment Checklist

- [ ] Database schema deployed
- [ ] API files uploaded and configured
- [ ] Database connection tested
- [ ] Analytics tracker added to website
- [ ] Production API key generated
- [ ] API endpoints tested
- [ ] Desktop admin panel connected
- [ ] SSL certificate verified
- [ ] Rate limiting configured
- [ ] Error logging enabled
- [ ] Backup strategy implemented

## Troubleshooting

### Common Issues

1. **Database Connection Failed**
   - Check database credentials
   - Verify MySQL service is running
   - Ensure PDO MySQL extension is installed

2. **API Returns 401 Unauthorized**
   - Verify API key is correct
   - Check if API key is active in database
   - Confirm X-API-Key header is being sent

3. **Tracker Not Collecting Data**
   - Check browser console for JavaScript errors
   - Verify tracker.js is loading properly
   - Confirm tracker-receiver.php is accessible

4. **CORS Errors**
   - Ensure proper CORS headers in API responses
   - Check if your domain is whitelisted

### Debugging Commands

```bash
# Check Apache error logs
tail -f /var/log/apache2/error.log

# Test database connection
php -r "new PDO('mysql:host=localhost;dbname=getnaukri_analytics', 'user', 'pass'); echo 'OK';"

# Test API with verbose output
curl -v -H "X-API-Key: your_key" https://getnaukri.co/api/health
```

## Maintenance

### Regular Tasks
- Monitor API usage and rate limits
- Check database size and optimize tables
- Review collected analytics data
- Update API keys periodically
- Monitor error logs

### Performance Optimization
- Enable query caching
- Use database indexing
- Implement Redis for API request caching
- Set up database backup automation

## Security Best Practices

1. **API Keys**
   - Rotate keys regularly
   - Use different keys for different environments
   - Store keys securely (never in client-side code)

2. **Rate Limiting**
   - Implement stricter limits in production
   - Monitor for abuse patterns
   - Set up alerts for rate limit violations

3. **Data Protection**
   - Encrypt sensitive data at rest
   - Implement proper data retention policies
   - Comply with privacy regulations (GDPR, etc.)

## Support

If you encounter issues:
1. Check the error logs first
2. Verify all configuration steps
3. Test each component individually
4. Contact support with specific error messages

The system should now be fully operational, allowing your desktop admin panel to monitor real-time analytics from your getnaukri.co website!