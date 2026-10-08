import { useEffect, useRef } from 'react';
import { mountLearn } from './learnRenderer.js';
import LearnOverview from './LearnOverview.jsx';
import './learn.css';

function LearnContent({ pathname }) {
  const host = useRef(null);
  useEffect(() => mountLearn(host.current, pathname), [pathname]);
  return <div ref={host} className="learn-page" />;
}

export default function Learn({ pathname = window.location.pathname }) {
  useEffect(() => { if (pathname.replace(/\/+$/, '') === '/learn') document.title = 'Learn | AInatiV'; }, [pathname]);
  return pathname.replace(/\/+$/, '') === '/learn' ? <LearnOverview pathname={pathname} /> : <LearnContent pathname={pathname} />;
}
