import React, { useEffect, useState } from 'react';
import { FiArrowUp } from 'react-icons/fi';

function ScrollToTopButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 320);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleClick = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <button
      type="button"
      aria-label="Scroll to top"
      onClick={handleClick}
      className={`scroll-top-button ${visible ? 'is-visible' : ''}`}
    >
      <FiArrowUp size={20} />
    </button>
  );
}

export default ScrollToTopButton;
