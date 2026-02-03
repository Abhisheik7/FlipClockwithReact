import { useEffect, useRef, useState } from 'react';

export default function TimerPanel({ theme }) {
  const [hours, setHours] = useState(0);
  const [minutes, setMinutes] = useState(0);
  const [seconds, setSeconds] = useState(0);
  
  const [totalSeconds, setTotalSeconds] = useState(0);
  const [remainingTime, setRemainingTime] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const intervalRef = useRef(null);

  // Audio for timer end
  const audioCtx = useRef(new (window.AudioContext || window.webkitAudioContext)());

  const playBeep = () => {
    const ctx = audioCtx.current;
    if (ctx.state === 'suspended') ctx.resume();
    
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.type = 'sine';
    osc.frequency.setValueAtTime(880, ctx.currentTime);
    gain.gain.setValueAtTime(0.5, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.5);
    
    osc.start();
    osc.stop(ctx.currentTime + 0.5);
  };

  useEffect(() => {
    if (isRunning && remainingTime > 0) {
      intervalRef.current = setInterval(() => {
        setRemainingTime((prev) => {
          if (prev <= 1) {
            clearInterval(intervalRef.current);
            setIsRunning(false);
            playBeep();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      clearInterval(intervalRef.current);
    }
    return () => clearInterval(intervalRef.current);
  }, [isRunning, remainingTime]);

  const startTimer = () => {
    if (remainingTime === 0) {
      const total = (parseInt(hours) || 0) * 3600 + (parseInt(minutes) || 0) * 60 + (parseInt(seconds) || 0);
      if (total === 0) return;
      setTotalSeconds(total);
      setRemainingTime(total);
    }
    setIsRunning(true);
  };

  const pauseTimer = () => setIsRunning(false);

  const resetTimer = () => {
    setIsRunning(false);
    setRemainingTime(0);
  };

  const formatTime = (totalSecs) => {
    const h = Math.floor(totalSecs / 3600);
    const m = Math.floor((totalSecs % 3600) / 60);
    const s = totalSecs % 60;
    return { 
      h: h.toString().padStart(2, '0'),
      m: m.toString().padStart(2, '0'),
      s: s.toString().padStart(2, '0')
    };
  };

  const { h, m, s } = formatTime(remainingTime);
  const progress = totalSeconds > 0 ? (remainingTime / totalSeconds) * 100 : 100;

  return (
    <div className={`glass-panel timer-panel`}>
      <div className="panel-header">
         <h3>⏳ Timer</h3>
      </div>
      
      {remainingTime === 0 && !isRunning ? (
        <div className="timer-setup">
          <div className="time-pickers" style={{display:'flex', gap:'10px', marginBottom:'20px'}}>
             <div className="picker-group">
                <label style={{display:'block', fontSize:'0.7rem', marginBottom:'5px', opacity:0.7}}>HRS</label>
                <input type="number" min="0" value={hours} onChange={e => setHours(e.target.value)} className="modern-input" style={{width:'70px'}} />
             </div>
             <div className="picker-sep" style={{fontSize:'2rem', opacity:0.5, lineHeight:'60px'}}>:</div>
             <div className="picker-group">
                <label style={{display:'block', fontSize:'0.7rem', marginBottom:'5px', opacity:0.7}}>MIN</label>
                <input type="number" min="0" max="59" value={minutes} onChange={e => setMinutes(e.target.value)} className="modern-input" style={{width:'70px'}} />
             </div>
             <div className="picker-sep" style={{fontSize:'2rem', opacity:0.5, lineHeight:'60px'}}>:</div>
             <div className="picker-group">
                <label style={{display:'block', fontSize:'0.7rem', marginBottom:'5px', opacity:0.7}}>SEC</label>
                <input type="number" min="0" max="59" value={seconds} onChange={e => setSeconds(e.target.value)} className="modern-input" style={{width:'70px'}} />
             </div>
          </div>
          <button onClick={startTimer} className="btn-primary" style={{width: '100%'}}>Start Timer</button>
        </div>
      ) : (
        <div className="timer-active" style={{display:'flex', flexDirection:'column', alignItems:'center'}}>
           <div className="progress-circle-container" style={{position:'relative', width:'180px', height:'180px', marginBottom:'25px'}}>
              <svg viewBox="0 0 100 100" style={{transform:'rotate(-90deg)', width:'100%', height:'100%'}}>
                 <circle cx="50" cy="50" r="45" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="4" />
                 <circle 
                    cx="50" cy="50" r="45" 
                    fill="none" 
                    stroke="#87cefa" 
                    strokeWidth="4" 
                    strokeLinecap="round"
                    strokeDasharray="283"
                    strokeDashoffset={283 - (283 * progress / 100)}
                    style={{transition: 'stroke-dashoffset 1s linear'}}
                 />
              </svg>
              <div className="timer-readout" style={{position:'absolute', top:'50%', left:'50%', transform:'translate(-50%, -50%)', fontSize:'2rem', fontWeight:'600'}}>
                {h}:{m}:{s}
              </div>
           </div>
           
           <div className="timer-controls" style={{display:'flex', gap:'15px'}}>
             {!isRunning ? 
               <button onClick={startTimer} className="btn-primary" style={{background:'#1abc9c', color:'#fff'}}>Resume</button> :
               <button onClick={pauseTimer} className="btn-primary" style={{background:'#f1c40f', color:'#333'}}>Pause</button>
             }
             <button onClick={resetTimer} className="btn-primary" style={{background:'#e74c3c', color:'#fff'}}>Reset</button>
           </div>
        </div>
      )}
    </div>
  );
}
