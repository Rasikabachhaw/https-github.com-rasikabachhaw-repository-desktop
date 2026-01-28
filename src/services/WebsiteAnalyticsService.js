import axios from 'axios';

class WebsiteAnalyticsService {
  constructor() {
    this.baseURL = 'https://getnaukri.co/api'; // Your website's API endpoint
    this.apiKey = localStorage.getItem('analyticsApiKey') || null;
    
    // Set up axios instance with default config
    this.apiClient = axios.create({
      baseURL: this.baseURL,
      timeout: 10000,
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      }
    });

    // Add auth interceptor
    this.apiClient.interceptors.request.use(
      (config) => {
        if (this.apiKey) {
          config.headers['X-API-Key'] = this.apiKey;
        }
        return config;
      },
      (error) => Promise.reject(error)
    );

    // Add response interceptor for error handling
    this.apiClient.interceptors.response.use(
      (response) => response,
      (error) => {
        if (error.response?.status === 401) {
          console.warn('API key invalid or missing');
        }
        return Promise.reject(error);
      }
    );
  }

  // Set API key for authentication
  setApiKey(apiKey) {
    this.apiKey = apiKey;
    localStorage.setItem('analyticsApiKey', apiKey);
  }

  // Test connection to the website API
  async testConnection() {
    try {
      const response = await this.apiClient.get('/health');
      return {
        success: true,
        message: 'Successfully connected to getnaukri.co API',
        data: response.data
      };
    } catch (error) {
      return {
        success: false,
        message: `Connection failed: ${error.message}`,
        error: error
      };
    }
  }

  // Get real-time website statistics
  async getRealTimeStats() {
    try {
      const response = await this.apiClient.get('/analytics/stats');
      return {
        success: true,
        data: response.data
      };
    } catch (error) {
      // Fallback to simulated data if API is not available
      console.warn('Using simulated data - API connection failed:', error.message);
      return {
        success: true,
        data: this.getSimulatedStats(),
        simulated: true
      };
    }
  }

  // Get active visitors count
  async getActiveVisitors() {
    try {
      const response = await this.apiClient.get('/analytics/active-visitors');
      return {
        success: true,
        data: response.data
      };
    } catch (error) {
      // Fallback to simulated data if API is not available
      console.warn('Using simulated active visitors data - API connection failed:', error.message);
      return {
        success: true,
        data: this.getSimulatedActiveVisitors(),
        simulated: true
      };
    }
  }

  // Get daily visit data
  async getDailyVisits(days = 7) {
    try {
      const response = await this.apiClient.get(`/analytics/daily-visits?days=${days}`);
      return {
        success: true,
        data: response.data
      };
    } catch (error) {
      console.warn('Using simulated daily data:', error.message);
      return {
        success: true,
        data: this.getSimulatedDailyVisits(),
        simulated: true
      };
    }
  }

  // Get monthly visit data
  async getMonthlyVisits(months = 6, type = 'past') {
    try {
      const response = await this.apiClient.get(`/analytics/monthly-visits?months=${months}&type=${type}`);
      return {
        success: true,
        data: response.data
      };
    } catch (error) {
      console.warn('Using simulated monthly data:', error.message);
      return {
        success: true,
        data: this.getSimulatedMonthlyVisits(type),
        simulated: true
      };
    }
  }

  // Get hourly visit data
  async getHourlyVisits() {
    try {
      const response = await this.apiClient.get('/analytics/hourly-visits');
      return {
        success: true,
        data: response.data
      };
    } catch (error) {
      console.warn('Using simulated hourly data:', error.message);
      return {
        success: true,
        data: this.getSimulatedHourlyVisits(),
        simulated: true
      };
    }
  }

  // Get page visit statistics
  async getPageVisits(limit = 10) {
    try {
      const response = await this.apiClient.get(`/analytics/page-visits?limit=${limit}`);
      return {
        success: true,
        data: response.data
      };
    } catch (error) {
      console.warn('Using simulated page data:', error.message);
      return {
        success: true,
        data: this.getSimulatedPageVisits(),
        simulated: true
      };
    }
  }

  // Get user engagement metrics
  async getUserEngagement() {
    try {
      const response = await this.apiClient.get('/analytics/user-engagement');
      return {
        success: true,
        data: response.data
      };
    } catch (error) {
      console.warn('Using simulated engagement data:', error.message);
      return {
        success: true,
        data: this.getSimulatedEngagementData(),
        simulated: true
      };
    }
  }

  // Get traffic sources data
  async getTrafficSources() {
    try {
      const response = await this.apiClient.get('/analytics/traffic-sources');
      return {
        success: true,
        data: response.data
      };
    } catch (error) {
      console.warn('Using simulated traffic sources data:', error.message);
      return {
        success: true,
        data: this.getSimulatedTrafficSources(),
        simulated: true
      };
    }
  }

  // Get geographic data
  async getGeographicData() {
    try {
      const response = await this.apiClient.get('/analytics/geographic');
      return {
        success: true,
        data: response.data
      };
    } catch (error) {
      console.warn('Using simulated geographic data:', error.message);
      return {
        success: true,
        data: this.getSimulatedGeographicData(),
        simulated: true
      };
    }
  }

  // Simulated data generators (fallback when API is unavailable)
  getSimulatedStats() {
    return {
      totalVisits: Math.floor(Math.random() * 50000) + 10000,
      uniqueVisitors: Math.floor(Math.random() * 30000) + 5000,
      bounceRate: `${Math.floor(Math.random() * 20) + 30}%`,
      avgSessionDuration: `${Math.floor(Math.random() * 3) + 1}m ${Math.floor(Math.random() * 60)}s`,
      pageViews: Math.floor(Math.random() * 80000) + 20000,
      pagesPerSession: (Math.random() * 2 + 1.5).toFixed(1),
      newUsers: `${Math.floor(Math.random() * 30) + 20}%`
    };
  }

  getSimulatedDailyVisits() {
    const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    return days.map(day => ({
      name: day,
      visits: Math.floor(Math.random() * 5000) + 2000,
      unique: Math.floor(Math.random() * 3000) + 1500,
      newUsers: Math.floor(Math.random() * 1000) + 500
    }));
  }

  getSimulatedMonthlyVisits(type = 'past') {
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const currentDate = new Date();
    const currentMonthIndex = currentDate.getMonth();
    
    if (type === 'past') {
      // Show previous months (last 6 months including current)
      const startIndex = (currentMonthIndex - 5 + 12) % 12; // Handle negative indexing
      const result = [];
      
      for (let i = 0; i < 6; i++) {
        const monthIndex = (startIndex + i) % 12;
        const monthName = months[monthIndex];
        
        // Simulate realistic decreasing trend for older months
        const baseVisits = Math.floor(Math.random() * 8000) + 12000;
        const decayFactor = 1 - (i * 0.1); // 10% decrease per month backward
        const visits = Math.floor(baseVisits * decayFactor);
        
        result.push({
          name: monthName,
          visits: visits,
          unique: Math.floor(visits * 0.8), // 80% unique visitors
          growth: i === 0 ? '+15%' : `${Math.floor(Math.random() * 20) - 10}%`
        });
      }
      
      return result;
    } else {
      // Future months (original behavior)
      return months.slice(0, 6).map((month, index) => ({
        name: month,
        visits: Math.floor(Math.random() * 20000) + 8000,
        unique: Math.floor(Math.random() * 15000) + 5000,
        growth: `${Math.floor(Math.random() * 20) - 5}%`
      }));
    }
  }

  getSimulatedHourlyVisits() {
    const now = new Date();
    const currentHour = now.getHours();
    
    // Generate 24 hours of data starting from the current hour
    return Array.from({ length: 24 }, (_, i) => {
      const hour = (currentHour + i) % 24;
      const timeString = `${hour.toString().padStart(2, '0')}:00`;
      
      // Calculate visits based on time of day (more traffic during business hours)
      const isBusinessHours = hour >= 8 && hour <= 18;
      const baseVisits = isBusinessHours ? 1000 : 100;
      const variance = isBusinessHours ? 2000 : 300;
      
      // Add some variation to make it look more realistic
      // For the current hour, we'll add some time-based adjustment
      let visits;
      if (hour === currentHour) {
        // For the current hour, adjust based on how far through the hour we are
        const minutesPast = now.getMinutes();
        // Scale visits based on how much of the hour has passed
        const hourProgress = (minutesPast / 60) * 0.8 + 0.2; // Range from 20% to 100% of normal value
        const baseValue = Math.floor(Math.random() * variance) + baseVisits;
        visits = Math.floor(baseValue * hourProgress);
      } else {
        visits = Math.floor(Math.random() * variance) + baseVisits;
      }
      
      // Unique visitors should be slightly less than total visits
      const unique = Math.floor(visits * (0.7 + Math.random() * 0.2));
      
      return {
        time: timeString,
        visits,
        unique
      };
    });
  }

  getSimulatedPageVisits() {
    return [
      { page: 'Home Page', url: 'https://getnaukri.co/', visits: 15420, unique: 12300, bounce: '28%', avgTime: '2m 15s' },
      { page: 'Find Jobs', url: 'https://getnaukri.co/find-jobs', visits: 8930, unique: 7200, bounce: '35%', avgTime: '3m 02s' },
      { page: 'About Us', url: 'https://getnaukri.co/about-us', visits: 6750, unique: 5800, bounce: '22%', avgTime: '1m 45s' },
      { page: 'Contact', url: 'https://getnaukri.co/contact', visits: 4200, unique: 3500, bounce: '40%', avgTime: '1m 20s' },
      { page: 'Blog', url: 'https://blogs.getnaukri.co/', visits: 3800, unique: 2900, bounce: '45%', avgTime: '2m 30s' },
      { page: 'Employer Login', url: 'https://www.getnaukri.co/login/employer', visits: 2100, unique: 1800, bounce: '32%', avgTime: '0m 45s' },
      { page: 'Job Seeker Login', url: 'https://www.getnaukri.co/login/jobseeker', visits: 1950, unique: 1650, bounce: '38%', avgTime: '0m 52s' }
    ];
  }

  getSimulatedEngagementData() {
    return {
      returningUsers: '65%',
      averagePagesPerSession: 2.3,
      averageSessionDuration: '2m 45s',
      scrollDepth: '58%',
      clickThroughRate: '12%'
    };
  }

  getSimulatedTrafficSources() {
    return [
      { source: 'Direct', visits: 35, percentage: '35%' },
      { source: 'Google Search', visits: 28, percentage: '28%' },
      { source: 'Social Media', visits: 15, percentage: '15%' },
      { source: 'Referral', visits: 12, percentage: '12%' },
      { source: 'Email', visits: 7, percentage: '7%' },
      { source: 'Other', visits: 3, percentage: '3%' }
    ];
  }

  getSimulatedGeographicData() {
    return [
      { country: 'India', visits: 45, percentage: '45%' },
      { country: 'USA', visits: 18, percentage: '18%' },
      { country: 'UK', visits: 12, percentage: '12%' },
      { country: 'Canada', visits: 8, percentage: '8%' },
      { country: 'Australia', visits: 6, percentage: '6%' },
      { country: 'Other', visits: 11, percentage: '11%' }
    ];
  }

  getSimulatedActiveVisitors() {
    return {
      current: Math.floor(Math.random() * 50) + 10, // Random number between 10-60
      today: Math.floor(Math.random() * 1000) + 500, // Random number between 500-1500
      yesterday: Math.floor(Math.random() * 1000) + 400, // Random number between 400-1400
      avgSession: `${Math.floor(Math.random() * 3) + 1}m ${Math.floor(Math.random() * 60)}s`,
      pagesPerVisit: (Math.random() * 2 + 1.5).toFixed(1),
      locations: [
        { city: 'Mumbai', visitors: Math.floor(Math.random() * 15) + 5 },
        { city: 'Delhi', visitors: Math.floor(Math.random() * 12) + 4 },
        { city: 'Bangalore', visitors: Math.floor(Math.random() * 10) + 3 },
        { city: 'Hyderabad', visitors: Math.floor(Math.random() * 8) + 2 },
        { city: 'Chennai', visitors: Math.floor(Math.random() * 6) + 2 }
      ]
    };
  }
}

export default new WebsiteAnalyticsService();