import React from 'react';
import { FLEET, formatPoints } from './shop.mjs';

export function Shop({ garage, purchaseTrain, back, progress }) {
  const [message, setMessage] = React.useState('');
  const [busy, setBusy] = React.useState(false);
  return (
    <section className="menu-help shop-panel" aria-label="Train shop">
      <div className="panel-heading">
        <h2>Train shop</h2>
        <button className="menu-back compact" onClick={back}>
          Back
        </button>
      </div>
      <div className="wallet">
        <span>Available points</span>
        <strong>{formatPoints(garage.balance)}</strong>
      </div>
      <p>
        {progress
          ? 'Finish normal runs to earn verified points. Trains are cosmetic.'
          : 'Finish normal runs to earn points. Trains are cosmetic and saved on this device.'}
      </p>
      {progress?.pending > 0 && <p role="status">{progress.pending} run(s) awaiting sync.</p>}
      <div className="fleet-list">
        {FLEET.map((train) => {
          const owned = garage.owned.includes(train.id);
          const equipped = garage.selected === train.id;
          return (
            <div className="fleet-item" key={train.id} style={{ '--train-color': train.color }}>
              <div
                className={'train-chip ' + (['bramble', 'ember'].includes(train.id) ? 'steam' : '')}
                aria-hidden="true"
              >
                <i />
                <b />
                <em />
              </div>
              <div className="fleet-identity">
                <strong>{train.name}</strong>
                <small>{train.description}</small>
              </div>
              <button
                aria-label={
                  equipped
                    ? train.name + ' equipped'
                    : owned
                      ? 'Equip ' + train.name
                      : 'Buy ' + train.name + ' for ' + formatPoints(train.price)
                }
                disabled={busy || equipped || (!owned && garage.balance < train.price)}
                onClick={async () => {
                  setBusy(true);
                  try {
                    setMessage(await purchaseTrain(train.id));
                  } finally {
                    setBusy(false);
                  }
                }}
              >
                {equipped ? 'Equipped' : owned ? 'Equip' : formatPoints(train.price)}
              </button>
            </div>
          );
        })}
      </div>
      {message && (
        <p className="shop-message" role="status">
          {message}
        </p>
      )}
    </section>
  );
}
