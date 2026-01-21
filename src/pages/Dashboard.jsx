import React, { useEffect, useState } from 'react';
import {
  getStats,
  getDailyVisits,
  getMonthlyVisits,
  getPageVisits,
  getHourlyVisits
} from '../api/analytics';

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

  useEffect(() => {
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
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return (
      <div style={{ padding: '40px', textAlign: 'center', fontWeight: 600 }}>
        Loading dashboard...
      </div>
    );
  }

  return (
    <div
      style={{
        minHeight: '100vh',
        background: `
          radial-gradient(circle at top right, #bfdbfe, transparent 40%),
          radial-gradient(circle at bottom left, #93c5fd, transparent 40%),
          linear-gradient(180deg, #f8fafc, #eef2ff)
        `,
        padding: '24px'
      }}
    >
      {/* Top Bar */}
      <div
        style={{
          maxWidth: '1300px',
          margin: '0 auto 30px',
          background: '#ffffff',
          padding: '18px 24px',
          borderRadius: '14px',
          boxShadow: '0 10px 25px rgba(0,0,0,0.08)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between'
        }}
      >
        <h1 style={{ margin: 0, color: '#111827', fontWeight: 800 }}>
          Admin Dashboard
        </h1>

        <button
          onClick={onLogout}
          style={{
            padding: '10px 18px',
            borderRadius: '10px',
            border: 'none',
            background: 'linear-gradient(135deg, #ef4444, #dc2626)',
            color: '#fff',
            cursor: 'pointer',
            fontWeight: 700
          }}
        >
          Log Out
        </button>
      </div>

      {/* Content */}
      <div style={{ maxWidth: '1300px', margin: '0 auto' }}>
        {/* Stats Row */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '20px',
            marginBottom: '30px'
          }}
        >
          <StatsCard title="Total Visits" value={stats.totalVisits} />
          <StatsCard title="Active Users" value={stats.activeUsers} />
          <StatsCard title="Bounce Rate" value={stats.bounceRate} />
          <StatsCard title="Avg. Session" value={stats.avgSession} />
        </div>

        {/* Hourly Visits */}
        <div style={{ marginBottom: '30px' }}>
          <HourlyVisitsChart data={hourlyData} />
        </div>

        {/* Charts Row */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(420px, 1fr))',
            gap: '20px',
            marginBottom: '30px'
          }}
        >
          <DailyVisitsChart data={dailyData} />
          <MonthlyVisitsChart data={monthlyData} />
        </div>

        {/* Table */}
        <div style={{ marginBottom: '30px' }}>
          <PageVisitsTable data={pageData} />
        </div>
      </div>
    </div>
  );
};

export default Dashboard; 
