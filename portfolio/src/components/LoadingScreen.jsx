// LoadingScreen.jsx
import { useEffect, useState } from 'react';
import '../styles/loading.css';

export default function LoadingScreen({ onFinish }) {
  const [percent, setPercent] = useState(0);

  useEffect(() => {
    let direction = 1;
    const interval = setInterval(() => {
      setPercent(prev => {
        const next = prev + direction * 4;
        if (next >= 100) direction = -1;
        if (next <= 0) {
          clearInterval(interval);
          setTimeout(onFinish, 500);
        }
        return Math.max(0, Math.min(100, next));
      });
    }, 40);

    return () => clearInterval(interval);
  }, [onFinish]);

  return (
    <div className="loading-container">
      <div className="loading-top">
        <div className="loading-left">Strategic Life & Career Coach</div>
        <div className="loading-center">KASIA SIWOSZ</div>
        <div className="loading-right">For London’s top 1%</div>
      </div>
      <div className="loading-percent">{percent}%</div>
      <div className="loading-bottom">Loading ...</div>
    </div>
  );
}