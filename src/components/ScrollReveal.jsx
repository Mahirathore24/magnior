import React from 'react';

function ScrollReveal({ effect = 'up', className = '', children }) {
  return <div className={`reveal reveal-${effect} ${className}`.trim()}>{children}</div>;
}

export default ScrollReveal;
