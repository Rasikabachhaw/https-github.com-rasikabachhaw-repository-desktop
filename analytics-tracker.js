/**
 * getnaukri.co Analytics Tracker
 * 
 * Add this JavaScript to your website to track visitor data
 * Place this in your website's footer or before closing </body> tag
 */

(function() {
    'use strict';
    
    // Configuration
    const CONFIG = {
        apiUrl: 'https://getnaukri.co/api/tracker',
        siteId: 'getnaukri-co-main',
        cookieName: '_gn_visitor',
        sessionIdCookie: '_gn_session',
        trackingEnabled: true,
        debug: false
    };
    
    // Global variables
    let visitorId = null;
    let sessionId = null;
    let pageStartTime = null;
    let scrollDepths = new Set();
    
    /**
     * Generate unique ID
     */
    function generateId() {
        return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
            const r = Math.random() * 16 | 0;
            const v = c === 'x' ? r : (r & 0x3 | 0x8);
            return v.toString(16);
        });
    }
    
    /**
     * Get or create visitor ID
     */
    function getVisitorId() {
        if (visitorId) return visitorId;
        
        // Try to get from cookie
        const cookieValue = getCookie(CONFIG.cookieName);
        if (cookieValue) {
            visitorId = cookieValue;
            return visitorId;
        }
        
        // Create new visitor ID
        visitorId = generateId();
        setCookie(CONFIG.cookieName, visitorId, 365); // 1 year expiry
        return visitorId;
    }
    
    /**
     * Get or create session ID
     */
    function getSessionId() {
        if (sessionId) return sessionId;
        
        // Try to get from cookie
        const cookieValue = getCookie(CONFIG.sessionIdCookie);
        if (cookieValue && !isSessionExpired(cookieValue)) {
            sessionId = cookieValue;
            return sessionId;
        }
        
        // Create new session
        sessionId = generateId();
        const sessionData = {
            id: sessionId,
            startTime: new Date().toISOString(),
            pageCount: 1
        };
        setCookie(CONFIG.sessionIdCookie, JSON.stringify(sessionData), 30/1440); // 30 minutes
        return sessionId;
    }
    
    /**
     * Check if session is expired
     */
    function isSessionExpired(sessionDataStr) {
        try {
            const sessionData = JSON.parse(sessionDataStr);
            const startTime = new Date(sessionData.startTime);
            const now = new Date();
            const thirtyMinutes = 30 * 60 * 1000; // 30 minutes in milliseconds
            return (now - startTime) > thirtyMinutes;
        } catch (e) {
            return true;
        }
    }
    
    /**
     * Cookie utilities
     */
    function setCookie(name, value, days) {
        let expires = '';
        if (days) {
            const date = new Date();
            date.setTime(date.getTime() + (days * 24 * 60 * 60 * 1000));
            expires = '; expires=' + date.toUTCString();
        }
        document.cookie = name + '=' + (value || '') + expires + '; path=/';
    }
    
    function getCookie(name) {
        const nameEQ = name + '=';
        const ca = document.cookie.split(';');
        for (let i = 0; i < ca.length; i++) {
            let c = ca[i];
            while (c.charAt(0) === ' ') c = c.substring(1, c.length);
            if (c.indexOf(nameEQ) === 0) return c.substring(nameEQ.length, c.length);
        }
        return null;
    }
    
    /**
     * Get page information
     */
    function getPageInfo() {
        return {
            url: window.location.href,
            path: window.location.pathname,
            title: document.title,
            referrer: document.referrer,
            screenWidth: screen.width,
            screenHeight: screen.height,
            userAgent: navigator.userAgent
        };
    }
    
    /**
     * Track page view
     */
    function trackPageView() {
        if (!CONFIG.trackingEnabled) return;
        
        const pageInfo = getPageInfo();
        const data = {
            event: 'pageview',
            visitorId: getVisitorId(),
            sessionId: getSessionId(),
            timestamp: new Date().toISOString(),
            page: pageInfo,
            device: {
                screenWidth: pageInfo.screenWidth,
                screenHeight: pageInfo.screenHeight,
                userAgent: pageInfo.userAgent
            }
        };
        
        sendEvent(data);
        logDebug('Page view tracked:', data);
    }
    
    /**
     * Track scroll depth
     */
    function trackScrollDepth() {
        if (!CONFIG.trackingEnabled) return;
        
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        const documentHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrollPercent = Math.round((scrollTop / documentHeight) * 100);
        
        // Track at 25%, 50%, 75%, 100%
        const milestones = [25, 50, 75, 100];
        for (const milestone of milestones) {
            if (scrollPercent >= milestone && !scrollDepths.has(milestone)) {
                scrollDepths.add(milestone);
                
                const data = {
                    event: 'scroll',
                    visitorId: getVisitorId(),
                    sessionId: getSessionId(),
                    timestamp: new Date().toISOString(),
                    scrollDepth: milestone,
                    pageUrl: window.location.href
                };
                
                sendEvent(data);
                logDebug('Scroll depth tracked:', milestone + '%');
            }
        }
    }
    
    /**
     * Track clicks
     */
    function trackClick(event) {
        if (!CONFIG.trackingEnabled) return;
        
        const target = event.target;
        const data = {
            event: 'click',
            visitorId: getVisitorId(),
            sessionId: getSessionId(),
            timestamp: new Date().toISOString(),
            element: {
                tagName: target.tagName,
                className: target.className,
                id: target.id,
                text: target.textContent ? target.textContent.substring(0, 50) : '',
                href: target.href || ''
            },
            pageUrl: window.location.href
        };
        
        sendEvent(data);
        logDebug('Click tracked:', data.element);
    }
    
    /**
     * Track form submissions
     */
    function trackFormSubmit(event) {
        if (!CONFIG.trackingEnabled) return;
        
        const form = event.target;
        const data = {
            event: 'form_submit',
            visitorId: getVisitorId(),
            sessionId: getSessionId(),
            timestamp: new Date().toISOString(),
            form: {
                id: form.id,
                name: form.name,
                action: form.action
            },
            pageUrl: window.location.href
        };
        
        sendEvent(data);
        logDebug('Form submission tracked:', data.form);
    }
    
    /**
     * Send event to API
     */
    function sendEvent(data) {
        if (!CONFIG.trackingEnabled) return;
        
        // Add site ID
        data.siteId = CONFIG.siteId;
        
        // Send via beacon for better reliability
        if (navigator.sendBeacon) {
            navigator.sendBeacon(CONFIG.apiUrl, JSON.stringify(data));
        } else {
            // Fallback to fetch
            fetch(CONFIG.apiUrl, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(data),
                keepalive: true
            }).catch(err => {
                logDebug('Event sending failed:', err);
            });
        }
    }
    
    /**
     * Calculate session duration
     */
    function calculateSessionDuration() {
        if (pageStartTime) {
            const duration = Math.round((new Date() - pageStartTime) / 1000);
            return duration;
        }
        return 0;
    }
    
    /**
     * Log debug messages
     */
    function logDebug(...args) {
        if (CONFIG.debug && console && console.log) {
            console.log('[GetNaukri Analytics]', ...args);
        }
    }
    
    /**
     * Initialize tracking
     */
    function init() {
        if (!CONFIG.trackingEnabled) {
            logDebug('Tracking is disabled');
            return;
        }
        
        // Set page start time
        pageStartTime = new Date();
        
        // Track initial page view
        trackPageView();
        
        // Track scroll depth
        window.addEventListener('scroll', trackScrollDepth);
        
        // Track clicks (delegated to document)
        document.addEventListener('click', trackClick, true);
        
        // Track form submissions
        document.addEventListener('submit', trackFormSubmit, true);
        
        // Track session duration when user leaves page
        window.addEventListener('beforeunload', function() {
            const duration = calculateSessionDuration();
            if (duration > 0) {
                const data = {
                    event: 'session_end',
                    visitorId: getVisitorId(),
                    sessionId: getSessionId(),
                    timestamp: new Date().toISOString(),
                    duration: duration,
                    pageUrl: window.location.href
                };
                sendEvent(data);
            }
        });
        
        logDebug('Analytics initialized');
    }
    
    /**
     * Public API
     */
    window.GetNaukriAnalytics = {
        // Manual tracking methods
        trackEvent: function(eventName, eventData = {}) {
            const data = {
                event: eventName,
                visitorId: getVisitorId(),
                sessionId: getSessionId(),
                timestamp: new Date().toISOString(),
                data: eventData,
                pageUrl: window.location.href
            };
            sendEvent(data);
            logDebug('Custom event tracked:', eventName, eventData);
        },
        
        trackConversion: function(conversionType, value = 0) {
            this.trackEvent('conversion', {
                type: conversionType,
                value: value
            });
        },
        
        // Getter methods
        getVisitorId: getVisitorId,
        getSessionId: getSessionId,
        
        // Configuration
        setDebugEnabled: function(enabled) {
            CONFIG.debug = enabled;
        },
        
        setTrackingEnabled: function(enabled) {
            CONFIG.trackingEnabled = enabled;
        }
    };
    
    // Initialize when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
    
})();