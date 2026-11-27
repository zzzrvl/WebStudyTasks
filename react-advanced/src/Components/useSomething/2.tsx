import { useLayoutEffect, useRef, useState } from 'react';

export const Tooltip = ({ text }: { text: string }) => {
  const [position, setPosition] = useState(0);
  const tooltipRef = useRef<HTMLDivElement>(null);

  // useLayoutEffect позволяет измерить подсказку и сдвинуть её до отрисовки браузером.
  // Пользователь сразу видит подсказку в нужном месте.
  useLayoutEffect(() => {
    const anchor = tooltipRef.current;
    if (!anchor) return;

    const updatePosition = () => {
      const { left, right } = anchor.getBoundingClientRect();
      const viewportWidth = document.documentElement.clientWidth;
      setPosition(Math.max(-left, Math.min(0, viewportWidth - right)));
    };

    updatePosition();
    window.addEventListener('resize', updatePosition);
    return () => window.removeEventListener('resize', updatePosition);
  }, [text]);

  return (
    <div ref={tooltipRef} style={{ display: 'inline-block', maxWidth: 'min(100%, 100vw)', overflowWrap: 'anywhere' }}>
      <div style={{ transform: `translateX(${position}px)` }}>{text}</div>
    </div>
  );
};
