import React, { useState, useEffect } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const HourlyVisitsChart = ({ data, isRealTime = false }) => {
  const [chartData, setChartData] = useState(data);

  useEffect(() => {
    if (!isRealTime) {
      setChartData(data);
      return;
    }

    const updateChartData = () => {
      const now = new Date();
      const currentHour = now.getHours();
      
      // Find the index of the current hour in the data
      const currentHourIndex = data.findIndex(item => {
        const itemHour = parseInt(item.time.split(':')[0]);
        return itemHour === currentHour;
      });
      
      if (currentHourIndex !== -1) {
        // Slice the data from the current hour onwards
        const filteredData = data.slice(currentHourIndex);
        setChartData(filteredData);
      } else {
        setChartData(data);
      }
    };

    // Update immediately
    updateChartData();

    // Update the chart data every 30 seconds to show real-time changes
    const interval = setInterval(updateChartData, 30000);

    return () => clearInterval(interval);
  }, [data, isRealTime]);

  return (
    <div style={{ background: 'white', padding: '20px', borderRadius: '20px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)', height: '400px' }}>
      <h3 style={{ marginBottom: '10px' }}>Hourly Traffic (Real-time)</h3>
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart
          data={chartData}
          margin={{
            top: 10,
            right: 30,
            left: 0,
            bottom: 40,
          }}
        >
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="time" />
          <YAxis />
          <Tooltip />
          <Area type="monotone" dataKey="visits" stroke="#8884d8" fill="#8884d8" />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};

export default HourlyVisitsChart;
