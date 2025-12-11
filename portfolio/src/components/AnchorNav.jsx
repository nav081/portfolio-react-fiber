// src/components/AnchorNav.jsx
import { useEffect, useState } from 'react';
import cn from 'classnames';

export default function AnchorNav() {
  const [active, setActive] = useState('');

  useEffect(() => {
    const ids = ['who', 'origins', 'education', 'banking', 'coaching', 'continue'];
    const observers = ids.map(id => {
      const el = document.getElementById(id);
      if (!el) return null;
      const obs = new IntersectionObserver(
        ([entry]) => entry.isIntersecting && setActive(id),
        { rootMargin: '-30% 0px -60% 0px', threshold: 0.01 }
      );
      obs.observe(el);
      return obs;
    });
    return () => observers.forEach(o => o && o.disconnect());
  }, []);

  const link = (id, label) => (
    <a
      key={id}
      className={cn('nav-link', { active: active === id })}
      href={`#${id}`}
    >
      {label}
    </a>
  );

  return (
    <nav className="anchor-nav">
      {link('who', 'Who')}
      {link('origins', 'Origins')}
      {link('education', 'Education')}
      {link('banking', 'Banking & Startups')}
      {link('coaching', 'Coaching')}
      {link('continue', 'Continue')}
    </nav>
  );
}