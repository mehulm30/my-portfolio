import React, { useEffect, useRef, useState } from 'react';
import { NFTS, NFT_COLLECTION } from '../data/profile';

const SideQuest = () => {
  const [open, setOpen] = useState(null); // index of the piece shown large
  const dialogRef = useRef(null);

  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    if (open !== null && !d.open) d.showModal();
    if (open === null && d.open) d.close();
  }, [open]);

  const step = (dir) => setOpen((i) => (i + dir + NFTS.length) % NFTS.length);

  const onKey = (e) => {
    if (e.key === 'ArrowRight') step(1);
    if (e.key === 'ArrowLeft') step(-1);
  };

  const piece = open !== null ? NFTS[open] : null;

  return (
    <section id="sidequest" className="section section-alt">
      <div className="container">
        <div className="section-head" data-aos="fade-up">
          <div>
            <p className="eyebrow">SIDE QUEST</p>
            <h2 className="section-title">When I'm not debugging,<br /><span className="accent-text">I'm pixel-pushing.</span></h2>
          </div>
          <p className="section-note narrow">
            A pixel-art NFT collection I designed myself, one square at a time. Mostly patience and a lot of zooming in.
          </p>
        </div>

        <div className="nft-grid">
          {NFTS.map((n, i) => (
            <button
              type="button"
              className="nft"
              key={n.name}
              style={{ background: n.bg }}
              onClick={() => setOpen(i)}
              aria-label={`View ${n.name} larger`}
              data-aos="fade-up"
              data-aos-delay={(i % 3) * 80}
            >
              <img src={n.image} alt={n.name} loading="lazy" />
              <span className="nft-label">
                <span>{n.name}</span>
                <span className="nft-num">#{String(i + 1).padStart(2, '0')}</span>
              </span>
            </button>
          ))}
        </div>

        {NFT_COLLECTION.link && (
          <div className="center-row">
            <a href={NFT_COLLECTION.link} target="_blank" rel="noreferrer" className="btn btn-outline">View the collection ↗</a>
          </div>
        )}
      </div>

      <dialog
        ref={dialogRef}
        className="nft-dialog"
        onClose={() => setOpen(null)}
        onKeyDown={onKey}
        onClick={(e) => e.target === dialogRef.current && setOpen(null)}
        aria-label={piece ? piece.name : 'NFT viewer'}
      >
        {piece && (
          <div className="nft-dialog-inner">
            <div className="nft-dialog-art" style={{ background: piece.bg }}>
              <img src={piece.image} alt={piece.name} />
            </div>
            <div className="nft-dialog-bar">
              <div>
                <p className="nft-dialog-name">{piece.name}</p>
                <p className="mono-label">#{String(open + 1).padStart(2, '0')} of {String(NFTS.length).padStart(2, '0')} · {NFT_COLLECTION.name}</p>
              </div>
              <div className="nft-dialog-actions">
                <button type="button" className="icon-btn" onClick={() => step(-1)} aria-label="Previous"><i className="bi bi-arrow-left"></i></button>
                <button type="button" className="icon-btn" onClick={() => step(1)} aria-label="Next"><i className="bi bi-arrow-right"></i></button>
                <button type="button" className="icon-btn" onClick={() => setOpen(null)} aria-label="Close"><i className="bi bi-x-lg"></i></button>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
};

export default SideQuest;
