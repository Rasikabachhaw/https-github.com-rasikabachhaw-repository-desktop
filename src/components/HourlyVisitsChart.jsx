import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const HourlyVisitsChart = ({ data }) => {
  return (
    <div style={{ background: 'white', padding: '20px', borderRadius: '20px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)', height: '400px' }}>
      <h3 style={{ marginBottom: '10px' }}>Hourly Traffic</h3>
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart
          data={data}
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
