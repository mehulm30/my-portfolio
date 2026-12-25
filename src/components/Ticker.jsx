import React from 'react';
import { TICKER } from '../data/profile';

const Ticker = () => (
  <div className="ticker" aria-label={TICKER.join(', ')}>
    <div className="ticker-track" aria-hidden="true">
      {[...TICKER, ...TICKER].map((word, i) => (
        <span className="ticker-item" key={i}>
          {word}<span className="accent-text">✦</span>
        </span>
      ))}
    </div>
  </div>
);

export default Ticker;
