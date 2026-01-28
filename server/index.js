import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';

const app = express();
const PORT = 3001;

app.use(cors());
app.use(bodyParser.json());

// In-memory data store (in a real app, use a database like MongoDB or PostgreSQL)
let visits = [];
let pageViews = {};

// Helper to get hourly segments
const getHourlySegments = () => {
  const segments = [];
  for (let i = 0; i < 24; i++) {
    const hour = i.toString().padStart(2, '0');
    segments.push({ time: `${hour}:00`, visits: 0 });
  }
  return segments;
};

// --- Endpoints ---

// 1. Tracking Endpoint (called by external websites)
app.post('/api/track', (req, res) => {
  const { url, page, referrer, timestamp } = req.body;
  
  const visit = {
    id: Date.now() + Math.random(),
    url,
    page: page || 'Unknown',
    referrer: referrer || 'Direct',
    timestamp: timestamp || new Date().toISOString()
  };

  visits.push(visit);

  // Update aggregated page views
  if (!pageViews[visit.page]) {
    pageViews[visit.page] = { visits: 0, unique: new Set(), bounce: 0, url: url };
  }
  pageViews[visit.page].visits++;
  // Simple unique check simulation (IP tracking would be better)
  pageViews[visit.page].unique.add(Math.floor(Math.random() * 1000)); 

  console.log(`[Track] New visit to ${visit.page}`);
  res.status(200).send({ status: 'ok' });
});

// 2. Dashboard Stats
app.get('/api/stats', (req, res) => {
  const totalVisits = visits.length;
  // Mock active users (visits in last 5 mins)
  const activeUsers = Math.floor(Math.random() * 10) + 5; 
  
  res.json({
    totalVisits,
    bounceRate: "42%", // Mock calculation
    avgSession: "3m 12s", // Mock calculation
    activeUsers
  });
});

// 3. Hourly Visits
app.get('/api/hourly', (req, res) => {
  const hourlyData = getHourlySegments();
  
  // Populate with real data from today
  visits.forEach(visit => {
    const date = new Date(visit.timestamp);
    const hour = date.getHours();
    if (hourlyData[hour]) {
      hourlyData[hour].visits++;
    }
  });

  res.json(hourlyData);
});

// 4. Daily Visits (Mocked for now as we don't have historical DB)
app.get('/api/daily', (req, res) => {
  res.json([
    { name: 'Mon', visits: 120 },
    { name: 'Tue', visits: 132 },
    { name: 'Wed', visits: 101 },
    { name: 'Thu', visits: 134 },
    { name: 'Fri', visits: 90 },
    { name: 'Sat', visits: 230 },
    { name: 'Sun', visits: 210 },
  ]);
});

// 5. Monthly Visits (Mocked)
app.get('/api/monthly', (req, res) => {
  res.json([
    { name: 'Jan', visits: 4000 },
    { name: 'Feb', visits: 3000 },
    { name: 'Mar', visits: 2000 },
    { name: 'Apr', visits: 2780 },
    { name: 'May', visits: 1890 },
    { name: 'Jun', visits: 2390 },
  ]);
});

// 6. Page Visits
app.get('/api/pages', (req, res) => {
  const pages = Object.keys(pageViews).map(key => ({
    page: key,
    url: pageViews[key].url,
    visits: pageViews[key].visits,
    unique: pageViews[key].unique.size,
    bounce: '30%' // Mock
  }));
  res.json(pages);
});

app.listen(PORT, () => {
  console.log(`Analytics Server running on http://localhost:${PORT}`);
});
