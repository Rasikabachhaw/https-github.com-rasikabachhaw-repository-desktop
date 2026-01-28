(function() {
  console.log("GetNaukri Tracker Initialized");

  function trackPageView() {
    const data = {
      url: window.location.href,
      page: document.title,
      referrer: document.referrer,
      timestamp: new Date().toISOString()
    };

    fetch('http://localhost:3001/api/track', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data)
    }).catch(err => console.error("Tracking Error:", err));
  }

  // Track initial load
  if (document.readyState === 'complete') {
    trackPageView();
  } else {
    window.addEventListener('load', trackPageView);
  }

  // Optional: Track history changes for SPAs
  let pushState = history.pushState;
  history.pushState = function() {
    pushState.apply(history, arguments);
    trackPageView();
  };
})();
