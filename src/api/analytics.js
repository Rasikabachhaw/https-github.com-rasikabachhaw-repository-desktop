import axios from 'axios';

const API_URL = 'http://localhost:3001/api';

export const getStats = async () => {
  try {
    const response = await axios.get(`${API_URL}/stats`);
    return response.data;
  } catch (error) {
    console.error("Error fetching stats:", error);
    return { totalVisits: 0, bounceRate: "0%", avgSession: "0m 0s", activeUsers: 0 };
  }
};

export const getDailyVisits = async () => {
  try {
    const response = await axios.get(`${API_URL}/daily`);
    return response.data;
  } catch (error) {
    console.error("Error fetching daily visits:", error);
    return [];
  }
};

export const getMonthlyVisits = async () => {
  try {
    const response = await axios.get(`${API_URL}/monthly`);
    return response.data;
  } catch (error) {
    console.error("Error fetching monthly visits:", error);
    return [];
  }
};

export const getHourlyVisits = async () => {
  try {
    const response = await axios.get(`${API_URL}/hourly`);
    return response.data;
  } catch (error) {
    console.error("Error fetching hourly visits:", error);
    return [];
  }
};

export const getPageVisits = async () => {
  try {
    const response = await axios.get(`${API_URL}/pages`);
    return response.data;
  } catch (error) {
    console.error("Error fetching page visits:", error);
    return [];
  }
};
