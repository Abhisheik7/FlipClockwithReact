import { useEffect, useRef, useState } from 'react';
import AlarmPanel from './AlarmPanel';
import Bubbles from './Bubbles';
import './FlipClock.css';
import FlipUnit from './FlipUnit';
import SettingsModal from './SettingsModal';
import TimerPanel from './TimerPanel';

function pad(n) {
  return n.toString().padStart(2, '0');
}

export default function FlipClock() {
  const [time, setTime] = useState(new Date());
  
  // Settings State
  const [is24Hour, setIs24Hour] = useState(localStorage.getItem('is24Hour') === 'true');
  const [theme, setTheme] = useState(localStorage.getItem('theme') || 'teal-radiant');
  const [showDate, setShowDate] = useState(localStorage.getItem('showDate') !== 'false');

  // Features
  const [activeView, setActiveView] = useState('clock');
  const [alarms, setAlarms] = useState(() => {
    const saved = localStorage.getItem('alarms');
    return saved ? JSON.parse(saved) : [];
  });
  
  const [showSettings, setShowSettings] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  
  const containerRef = useRef(null);
  const audioRef = useRef(new Audio('https://assets.mixkit.co/active_storage/sfx/2869/2869-preview.mp3'));

  useEffect(() => {
    localStorage.setItem('is24Hour', is24Hour);
    localStorage.setItem('theme', theme);
    localStorage.setItem('showDate', showDate);
    localStorage.setItem('alarms', JSON.stringify(alarms));
    // Apply to body for non-fullscreen contexts or fallbacks
    document.body.className = `theme-${theme}`;
  }, [is24Hour, theme, showDate, alarms]);

  useEffect(() => {
    const id = setInterval(() => {
      const now = new Date();
      setTime(now);

      const currentHM = `${pad(now.getHours())}:${pad(now.getMinutes())}`;
      const currentS = now.getSeconds();
      
      if (currentS === 0) {
        alarms.forEach(alarm => {
          if (alarm.active && alarm.time === currentHM) {
            audioRef.current.play().catch(e => console.log("Audio play failed", e));
            if (Notification.permission === 'granted') {
              new Notification("Alarm!", { body: `It's ${currentHM}!` });
            } else if (Notification.permission !== 'denied') {
              Notification.requestPermission();
            }
          }
        });
      }
    }, 1000);
    return () => clearInterval(id);
  }, [alarms]);

  useEffect(() => {
    const handleFsChange = () => setIsFullscreen(!!document.fullscreenElement);
    document.addEventListener('fullscreenchange', handleFsChange);
    return () => document.removeEventListener('fullscreenchange', handleFsChange);
  }, []);

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      containerRef.current.requestFullscreen().catch(err => console.log(err));
    } else {
      document.exitFullscreen();
    }
  };

  const rawHours = time.getHours();
  const hours = is24Hour
    ? pad(rawHours)
    : pad(rawHours % 12 === 0 ? 12 : rawHours % 12);
  const ampm = rawHours >= 12 ? 'PM' : 'AM';

  const dateString = time.toLocaleDateString(undefined, {
    weekday: 'long', day: 'numeric', month: 'long', year: 'numeric'
  });

  return (
    // FIX applied here: added 'theme-' prefix to match CSS
    <div className={`flipclock-layout theme-${theme} ${isFullscreen ? 'fullscreen-mode' : ''}`} ref={containerRef}>
      <Bubbles />
      
      {/* Header */}
      <header className="app-header">
        <div className="view-switcher">
          <button className={activeView==='clock'?'active':''} onClick={() => setActiveView('clock')}>Time</button>
          <button className={activeView==='alarm'?'active':''} onClick={() => setActiveView('alarm')}>Alarm</button>
          <button className={activeView==='timer'?'active':''} onClick={() => setActiveView('timer')}>Timer</button>
        </div>
        
        <div className="header-actions">
           {/* Modern Format Toggle */}
            <div className="format-toggle" onClick={() => setIs24Hour(!is24Hour)} title="Toggle Format">
               <span className={!is24Hour ? 'active' : ''}>12H</span>
               <span className={is24Hour ? 'active' : ''}>24H</span>
            </div>
             <button onClick={() => setShowSettings(true)} className="action-btn icon" title="Settings">⚙️</button>
             <button onClick={toggleFullscreen} className="action-btn icon" title="Fullscreen">⛶</button>
        </div>
      </header>

      {/* Main Stage */}
      <main className="main-stage">
        {activeView === 'clock' && (
          <div className="clock-view-container fade-in-up">
             {/* Unified Time Container Wrapper */}
             <div className="unified-time-container" style={{display:'flex', flexDirection:'column', alignItems:'center'}}>
                 <div className="flipclock">
                  <FlipUnit label="Hours" value={hours} />
                  <div className="sep">:</div>
                  <FlipUnit label="Minutes" value={pad(time.getMinutes())} />
                  <div className="sep">:</div>
                  <FlipUnit label="Seconds" value={pad(time.getSeconds())} />
                  {!is24Hour && <div className="ampm-box">{ampm}</div>}
                </div>

                {showDate && (
                  <div className="date-display-clean">
                    {dateString}
                  </div>
                )}
             </div>
          </div>
        )}

        {activeView === 'alarm' && (
          <div className="fade-in-up panel-container">
             <AlarmPanel theme={theme} alarms={alarms} setAlarms={setAlarms} />
          </div>
        )}
        
        {activeView === 'timer' && (
           <div className="fade-in-up panel-container">
              <TimerPanel theme={theme} />
           </div>
        )}
      </main>

      <SettingsModal 
        show={showSettings} 
        onClose={() => setShowSettings(false)}
        activeView={activeView} 
        theme={theme} toggleTheme={() => setTheme(theme==='teal-radiant'?'minimal-dark':'teal-radiant')}
        showDate={showDate} toggleDate={() => setShowDate(!showDate)}
      />
    </div>
  );
}
