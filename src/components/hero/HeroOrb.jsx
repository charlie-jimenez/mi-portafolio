import React, { lazy, Suspense, useEffect, useRef, useState } from 'react';
import OrbFallback from './OrbFallback.jsx';

const OrbScene = lazy(() => import('./OrbScene.jsx'));

function supportsWebGL() {
  try {
    const canvas = document.createElement('canvas');
    const context = canvas.getContext('webgl2') || canvas.getContext('webgl');
    if (!context) return false;

    context.getExtension('WEBGL_lose_context')?.loseContext();
    return true;
  } catch {
    return false;
  }
}

class OrbErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { failed: false };
  }

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

export default function HeroOrb() {
  const layerRef = useRef(null);
  const [webglAvailable, setWebglAvailable] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(true);
  const [isCompact, setIsCompact] = useState(false);
  const [isInView, setIsInView] = useState(
    () => typeof window !== 'undefined' && !('IntersectionObserver' in window)
  );

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      setWebglAvailable(supportsWebGL());
    });

    return () => window.cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const compactQuery = window.matchMedia('(max-width: 640px), (pointer: coarse)');
    const updatePreferences = () => {
      setPrefersReducedMotion(motionQuery.matches);
      setIsCompact(compactQuery.matches);
    };

    updatePreferences();
    motionQuery.addEventListener('change', updatePreferences);
    compactQuery.addEventListener('change', updatePreferences);

    return () => {
      motionQuery.removeEventListener('change', updatePreferences);
      compactQuery.removeEventListener('change', updatePreferences);
    };
  }, []);

  useEffect(() => {
    const layer = layerRef.current;
    if (!layer) return undefined;

    if (!('IntersectionObserver' in window)) return undefined;

    const observer = new IntersectionObserver(([entry]) => {
      setIsInView(entry.isIntersecting);
    }, { rootMargin: '120px' });

    observer.observe(layer);
    return () => observer.disconnect();
  }, []);

  const showScene = webglAvailable && isInView;

  return (
    <div ref={layerRef} className="hero-wave-layer" aria-hidden="true">
      {showScene ? (
        <OrbErrorBoundary fallback={<OrbFallback />}>
          <Suspense fallback={<OrbFallback />}>
            <OrbScene compact={isCompact} motionEnabled={!prefersReducedMotion} />
          </Suspense>
        </OrbErrorBoundary>
      ) : (
        <OrbFallback />
      )}
    </div>
  );
}