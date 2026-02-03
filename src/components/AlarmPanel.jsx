import { useState } from 'react';

export default function AlarmPanel({ theme, alarms, setAlarms }) {
  const [newTime, setNewTime] = useState("");

  const addAlarm = () => {
    if (!newTime) return;
    const newAlarm = {
      id: Date.now(),
      time: newTime,
      active: true,
      label: 'Alarm'
    };
    setAlarms([...alarms, newAlarm]);
    setNewTime("");
  };

  const toggleAlarm = (id) => {
    setAlarms(alarms.map(a => 
      a.id === id ? { ...a, active: !a.active } : a
    ));
  };

  const deleteAlarm = (id) => {
    setAlarms(alarms.filter(a => a.id !== id));
  };

  return (
    <div className={`glass-panel alarm-panel`}>
      <div className="panel-header">
         <h3>⏰ Alarms</h3>
      </div>
      
      <div className="add-alarm-box">
        <input 
          type="time" 
          value={newTime}
          onChange={(e) => setNewTime(e.target.value)}
          className="modern-input"
        />
        <button onClick={addAlarm} className="btn-primary">Add</button>
      </div>

      <ul className="alarm-list">
        {alarms.map(alarm => (
          <li key={alarm.id} className="alarm-item">
            <span className={`alarm-time ${!alarm.active ? 'disabled' : ''}`}>
              {alarm.time}
            </span>
            <div className="alarm-controls">
              <label className="switch-toggle" title="Toggle Alarm">
                <input 
                  type="checkbox" 
                  checked={alarm.active} 
                  onChange={() => toggleAlarm(alarm.id)} 
                />
                <span className="slider"></span>
              </label>
              <button 
                onClick={() => deleteAlarm(alarm.id)} 
                className="delete-btn"
                title="Delete"
              >
                ✕
              </button>
            </div>
          </li>
        ))}
        {alarms.length === 0 && <p className="empty-msg" style={{opacity:0.5}}>No alarms set</p>}
      </ul>
    </div>
  );
}
