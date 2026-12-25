import React, { useEffect, useState } from 'react';

const TZ = 'Asia/Kolkata';
const timeFmt = new Intl.DateTimeFormat('en-US', { timeZone: TZ, hour: 'numeric', minute: '2-digit', hour12: true });
const hourFmt = new Intl.DateTimeFormat('en-GB', { timeZone: TZ, hour: '2-digit', hourCycle: 'h23' });

// What I'm "probably" doing at each hour in Mumbai.
const statusFor = (h) => {
  if (h < 6) return 'probably asleep (or debugging)';
  if (h < 10) return 'brewing coffee';
  if (h < 13) return 'writing tests';
  if (h < 14) return 'lunch break, tests running';
  if (h < 19) return 'probably debugging';
  if (h < 23) return 'shipping side projects';
  return 'one more test, then sleep';
};

const LocalTime = () => {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 20000);
    return () => clearInterval(id);
  }, []);

  const hour = Number(hourFmt.format(now)) % 24;

  return (
    <div className="hero-status">
      <span className="hs-time">
        <span className="hs-dot" aria-hidden="true"></span>
        {timeFmt.format(now)} in Mumbai
      </span>
      <span>status: {statusFor(hour)}</span>
    </div>
  );
};

export default LocalTime;
