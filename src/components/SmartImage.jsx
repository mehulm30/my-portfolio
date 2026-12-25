import React, { useState } from 'react';

// Shows the image if the file exists; otherwise shows a labelled placeholder,
// so missing photos or banners never appear as broken images.
const SmartImage = ({ src, alt, className = '', placeholder, children }) => {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div className={`img-placeholder ${className}`} role="img" aria-label={alt}>
        {children}
        {placeholder && <span className="img-placeholder-label">{placeholder}</span>}
      </div>
    );
  }

  return <img src={src} alt={alt} className={className} loading="lazy" onError={() => setFailed(true)} />;
};

export default SmartImage;
