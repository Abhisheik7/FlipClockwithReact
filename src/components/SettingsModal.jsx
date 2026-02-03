
export default function SettingsModal({ onClose, show, theme, toggleTheme, showDate, toggleDate }) {
  if (!show) return null;

  return (
    <div className="modal-overlay fade-in">
      <div className="glass-modal">
        <div className="modal-header">
           <h2>Preferences</h2>
           <button onClick={onClose} className="close-btn">✕</button>
        </div>
        
        <div className="settings-list">
            <div className="setting-item">
                <div className="setting-info">
                    <span className="setting-title">Visual Theme</span>
                    <span className="setting-desc">{theme === 'teal-radiant' ? 'Radiant Teal' : 'Minimal Dark'}</span>
                </div>
                <label className="switch-toggle" title="Toggle Theme">
                    <input type="checkbox" checked={theme === 'minimal-dark'} onChange={toggleTheme} />
                    <span className="slider"></span>
                </label>
            </div>
            
            <div className="setting-item">
                <div className="setting-info">
                    <span className="setting-title">Show Date</span>
                    <span className="setting-desc">Display calendar date below clock</span>
                </div>
                <label className="switch-toggle" title="Toggle Date">
                    <input type="checkbox" checked={showDate} onChange={toggleDate} />
                    <span className="slider"></span>
                </label>
            </div>
        </div>
      </div>
    </div>
  );
}
