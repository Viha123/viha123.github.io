// src/components/P5Wrapper.jsx
import { useEffect, useRef } from 'react';
import p5 from 'p5';

export default function P5Wrapper({ sketch, ...props }) {
  const containerRef = useRef(null);
  const p5InstanceRef = useRef(null);

  // 1. Initialize and clean up the p5 instance
  useEffect(() => {
    p5InstanceRef.current = new p5(sketch, containerRef.current);

    // Crucial: Remove the canvas when the component unmounts
    return () => {
      p5InstanceRef.current.remove();
    };
  }, [sketch]);

  // 2. Pass updated React props to the running sketch smoothly
  useEffect(() => {
    if (p5InstanceRef.current && p5InstanceRef.current.updateWithProps) {
      p5InstanceRef.current.updateWithProps(props);
    }
  }, [props]);

  return <div ref={containerRef} />;
}