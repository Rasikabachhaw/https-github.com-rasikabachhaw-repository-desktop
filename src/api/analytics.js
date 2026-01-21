export const getStats = async () => {
  return {
    totalVisits: 12500,
    bounceRate: "45%",
    avgSession: "2m 30s",
    activeUsers: 340
  };
};

export const getDailyVisits = async () => {
  return [
    { name: 'Mon', visits: 4000 },
    { name: 'Tue', visits: 3000 },
    { name: 'Wed', visits: 2000 },
    { name: 'Thu', visits: 2780 },
    { name: 'Fri', visits: 1890 },
    { name: 'Sat', visits: 2390 },
    { name: 'Sun', visits: 3490 },
  ];
};

export const getMonthlyVisits = async () => {
  return [
    { name: 'Jan', visits: 4000 },
    { name: 'Feb', visits: 3000 },
    { name: 'Mar', visits: 2000 },
    { name: 'Apr', visits: 2780 },
    { name: 'May', visits: 1890 },
    { name: 'Jun', visits: 2390 },
  ];
};

export const getHourlyVisits = async () => {
  return [
    { time: '00:00', visits: 120 }, { time: '01:00', visits: 80 },
    { time: '02:00', visits: 50 }, { time: '03:00', visits: 30 },
    { time: '04:00', visits: 40 }, { time: '05:00', visits: 100 },
    { time: '06:00', visits: 250 }, { time: '07:00', visits: 500 },
    { time: '08:00', visits: 900 }, { time: '09:00', visits: 1200 },
    { time: '10:00', visits: 1100 }, { time: '11:00', visits: 1050 },
    { time: '12:00', visits: 950 }, { time: '13:00', visits: 1150 },
    { time: '14:00', visits: 1300 }, { time: '15:00', visits: 1250 },
    { time: '16:00', visits: 1100 }, { time: '17:00', visits: 900 },
    { time: '18:00', visits: 700 }, { time: '19:00', visits: 500 },
    { time: '20:00', visits: 400 }, { time: '21:00', visits: 300 },
    { time: '22:00', visits: 200 }, { time: '23:00', visits: 150 },
  ];
};

export const getPageVisits = async () => {
  return [
    { page: 'Home Page', url: 'https://getnaukri.co/', visits: 2400, unique: 1800, bounce: '30%' },
    { page: 'Find Jobs', url: 'https://getnaukri.co/find-jobs', visits: 1398, unique: 1000, bounce: '40%' },
    { page: 'About Us', url: 'https://getnaukri.co/about-us', visits: 9800, unique: 7600, bounce: '25%' },
    { page: 'Blogs', url: 'https://blogs.getnaukri.co/', visits: 3908, unique: 2000, bounce: '50%' },
    { page: 'Employer Login', url: 'https://www.getnaukri.co/login/employer', visits: 1200, unique: 800, bounce: '35%' },
    { page: 'Employer Signup', url: 'https://www.getnaukri.co/signup/employer', visits: 1200, unique: 800, bounce: '35%' },
    { page: 'Candidate Login', url: 'https://www.getnaukri.co/login/jobseeker', visits: 1200, unique: 800, bounce: '35%' },
    { page: 'Candidate Signup', url: 'https://www.getnaukri.co/signup/jobseeker', visits: 1200, unique: 800, bounce: '35%' },
  ];
};
