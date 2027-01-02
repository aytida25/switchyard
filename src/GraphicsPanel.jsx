import React from 'react';
import { DEFAULT_GRAPHICS, GRAPHICS_OPTIONS } from './graphicsSettings.mjs';

export function GraphicsPanel({ graphics, setGraphics, rendererMode, back }) {
  return (
    <div className="menu-help settings-panel graphics-panel" aria-label="Graphics settings">
      <div className="panel-heading">
        <h2>Graphics</h2>
        <button className="menu-back compact" onClick={back}>
          Back
        </button>
      </div>
      <p>
        Effects are independent. High-cost effects may reduce frame rate on phones. Motion blur
        respects your device's reduced-motion preference.
      </p>
      {rendererMode === '2D' && (
        <p role="status">2D mode: only particles apply. Other preferences are saved for 3D mode.</p>
      )}
      <div className="graphics-options">
        {GRAPHICS_OPTIONS.map(([key, label, description, cost]) => (
          <button
            key={key}
            className="sound-setting graphics-option"
            role="switch"
            aria-label={label}
            aria-checked={graphics[key]}
            onClick={() => setGraphics({ ...graphics, [key]: !graphics[key] })}
          >
            <span>
              <strong>{label}</strong>
              <small>
                {description}
                {cost === 'High' ? ' · High GPU cost' : ''}
              </small>
            </span>
            <b aria-hidden="true">{graphics[key] ? 'On' : 'Off'}</b>
          </button>
        ))}
      </div>
      <button className="menu-back" onClick={() => setGraphics(DEFAULT_GRAPHICS)}>
        Reset graphics
      </button>
    </div>
  );
}
