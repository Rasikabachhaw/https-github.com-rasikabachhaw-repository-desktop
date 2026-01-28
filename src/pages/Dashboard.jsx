import React, { useEffect, useState } from 'react';
import { getStats, getDailyVisits, getMonthlyVisits, getPageVisits, getHourlyVisits } from '../api/analytics';
import StatsCard from '../components/StatsCard';
import DailyVisitsChart from '../components/DailyVisitsChart';
import MonthlyVisitsChart from '../components/MonthlyVisitsChart';
import PageVisitsTable from '../components/PageVisitsTable';
import HourlyVisitsChart from '../components/HourlyVisitsChart';

const Dashboard = ({ onLogout }) => {
  const [stats, setStats] = useState(null);
  const [dailyData, setDailyData] = useState([]);
  const [monthlyData, setMonthlyData] = useState([]);
  const [pageData, setPageData] = useState([]);
  const [hourlyData, setHourlyData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [lastUpdated, setLastUpdated] = useState(new Date());

  const fetchData = async () => {
    try {
      const statsData = await getStats();
      const daily = await getDailyVisits();
      const monthly = await getMonthlyVisits();
      const pages = await getPageVisits();
      const hourly = await getHourlyVisits();

      setStats(statsData);
      setDailyData(daily);
      setMonthlyData(monthly);
      setPageData(pages);
      setHourlyData(hourly);
      setLastUpdated(new Date());
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
    // Poll every 5 seconds for real-time updates
    const interval = setInterval(fetchData, 5000);
    return () => clearInterval(interval);
  }, []);

  if (loading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', background: '#f5f7fa' }}>
        <div style={{ fontSize: '18px', color: '#666' }}>Initializing Dashboard...</div>
      </div>
    );
  }

  return (
    <div style={{ padding: '20px', maxWidth: '1400px', margin: '0 auto', fontFamily: "'Segoe UI', Roboto, Helvetica, Arial, sans-serif" }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
        <div>
          <h1 style={{ margin: 0, color: '#1a1a1a', fontSize: '28px', fontWeight: '700' }}>Analytics Dashboard</h1>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '8px' }}>
            <span style={{ 
              display: 'inline-block', width: '8px', height: '8px', borderRadius: '50%', 
              backgroundColor: '#22c55e', boxShadow: '0 0 0 2px rgba(34, 197, 94, 0.2)' 
            }}></span>
            <span style={{ fontSize: '14px', color: '#666' }}>Live Monitoring • Updated {lastUpdated.toLocaleTimeString()}</span>
          </div>
        </div>
        <button 
          onClick={onLogout}
          style={{
            padding: '10px 20px',
            backgroundColor: 'white',
            border: '1px solid #e5e7eb',
            borderRadius: '6px',
            color: '#374151',
            cursor: 'pointer',
            fontWeight: '500',
            transition: 'all 0.2s',
            boxShadow: '0 1px 2px rgba(0,0,0,0.05)'
          }}
          onMouseOver={(e) => { e.target.style.backgroundColor = '#f9fafb'; e.target.style.borderColor = '#d1d5db'; }}
          onMouseOut={(e) => { e.target.style.backgroundColor = 'white'; e.target.style.borderColor = '#e5e7eb'; }}
        >
          Log Out
        </button>
      </div>
      
      {/* Stats Row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '24px', marginBottom: '30px' }}>
        <StatsCard title="Total Visits" value={stats.totalVisits} />
        <StatsCard title="Active Users" value={stats.activeUsers} />
        <StatsCard title="Bounce Rate" value={stats.bounceRate} />
        <StatsCard title="Avg. Session" value={stats.avgSession} />
      </div>

      {/* Hourly Visits Chart (Real-time focus) */}
      <div style={{ marginBottom: '30px' }}>
        <HourlyVisitsChart data={hourlyData} />
      </div>

      {/* Charts Row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(500px, 1fr))', gap: '24px', marginBottom: '30px' }}>
        <DailyVisitsChart data={dailyData} />
        <MonthlyVisitsChart data={monthlyData} />
      </div>

      {/* Table Row */}
      <div style={{ marginBottom: '30px' }}>
        <PageVisitsTable data={pageData} />
      </div>
    </div>
  );
};

export default Dashboard;
