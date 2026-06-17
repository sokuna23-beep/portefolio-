import { useEffect, useRef, useState } from 'react';

interface Stream {
  x: number; // Horizontal percentage (0 to 100)
  y: number; // Vertical position (pixels)
  speed: number; // Core speed
  width: number; // Base stroke width
  length: number; // Stream segment length
  opacity: number; // Alpha transparency
  colorType: 'blue' | 'ocean' | 'turquoise' | 'white';
  sineAmplitude: number; // Wave curvature depth
  sineFrequency: number; // Wave frequency
  phase: number; // Horizontal waving start phase
  layer: 1 | 2 | 3 | 4 | 5; // Parallax depth levels
  lastPulse: number; // Highlight shimmering tracker
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  colorType: 'blue' | 'turquoise' | 'white';
  life: number;
  maxLife: number;
}

export default function WaterfallBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const scrollYRef = useRef<number>(0);
  const mouseRef = useRef<{ x: number; y: number; active: boolean }>({ x: 0, y: 0, active: false });
  
  // State to track if the system is in reduced motion preference (CSS prefers-reduced-motion)
  const [reducedMotion, setReducedMotion] = useState(false);
  // Dynamic performance throttling state
  const [isPerformanceThrottled, setIsPerformanceThrottled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      scrollYRef.current = window.scrollY;
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current = {
        x: e.clientX,
        y: e.clientY,
        active: true,
      };
    };

    const handleMouseLeave = () => {
      mouseRef.current.active = false;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mouseleave', handleMouseLeave, { passive: true });

    // Track standard media query selection changes for Accessibility comfort
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mediaQuery.matches);

    const handleMediaQueryChange = (e: MediaQueryListEvent) => {
      setReducedMotion(e.matches);
    };

    if (mediaQuery.addEventListener) {
      mediaQuery.addEventListener('change', handleMediaQueryChange);
    }

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
      if (mediaQuery.removeEventListener) {
        mediaQuery.removeEventListener('change', handleMediaQueryChange);
      }
    };
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = window.innerWidth;
    let height = window.innerHeight;

    // Responsive initial configuration
    let isMobile = width < 768;
    let isTablet = width >= 768 && width < 1024;
    
    // Auto scale elements counts to save battery and GPU cycles
    let streamCountMultiplier = isMobile ? 0.3 : isTablet ? 0.6 : 1.0;
    let particleCountMultiplier = isMobile ? 0.25 : isTablet ? 0.6 : 1.0;

    const handleResize = () => {
      if (!canvas) return;
      width = window.innerWidth;
      height = window.innerHeight;
      
      const prevMobile = isMobile;
      isMobile = width < 768;
      isTablet = width >= 768 && width < 1024;

      // Adjust density on orientation changes or screen resize thresholds
      if (prevMobile !== isMobile) {
        streamCountMultiplier = isMobile ? 0.3 : isTablet ? 0.6 : 1.0;
        particleCountMultiplier = isMobile ? 0.25 : isTablet ? 0.6 : 1.0;
        rebuildStreams();
      }
      
      const dpr = window.devicePixelRatio || 1;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      
      ctx.scale(dpr, dpr);
    };

    window.addEventListener('resize', handleResize);
    
    // Palette generator matching client strict preferences
    const colors = {
      blue: 'rgba(147, 197, 253, ',       // Light Blue
      ocean: 'rgba(14, 165, 233, ',       // Ocean Blue
      turquoise: 'rgba(45, 212, 191, ',   // Turquoise
      white: 'rgba(255, 255, 255, '       // Translucent White
    };

    let streams: Stream[] = [];
    let particles: Particle[] = [];

    // Helper functions for dynamic construction
    const rebuildStreams = () => {
      streams = [];
      const totalStreams = Math.floor((isMobile ? 30 : isTablet ? 60 : 100) * streamCountMultiplier * (isPerformanceThrottled ? 0.5 : 1));

      for (let i = 0; i < totalStreams; i++) {
        const layerRand = Math.random();
        let layer: 1 | 2 | 3 | 4 | 5 = 3;
        if (layerRand < 0.15) layer = 1;      // Background ambient mist columns
        else if (layerRand < 0.35) layer = 2; // Broad slow transparent sheets
        else if (layerRand < 0.75) layer = 3; // Main cascading threads
        else if (layerRand < 0.90) layer = 4; // Interactive splashing streams
        else layer = 5;                       // Luminous shimmering threads

        // Variables dependent on depth levels
        let baseSpeed = 1.0;
        let baseWidth = 2.0;
        let baseLength = 300;
        let opacityMultiplier = 1.0;

        switch (layer) {
          case 1: // Deep soft background mist
            baseSpeed = 0.2 + Math.random() * 0.2;
            baseWidth = (isMobile ? 10 : 20) + Math.random() * 20;
            baseLength = height * 0.7;
            opacityMultiplier = 0.04;
            break;
          case 2: // Big transparent sheets
            baseSpeed = 0.7 + Math.random() * 0.5;
            baseWidth = 3 + Math.random() * 6;
            baseLength = 350 + Math.random() * 250;
            opacityMultiplier = 0.07;
            break;
          case 3: // Active wavy stream cords
            baseSpeed = 1.5 + Math.random() * 1.2;
            baseWidth = 1.0 + Math.random() * 1.8;
            baseLength = 200 + Math.random() * 200;
            opacityMultiplier = 0.10;
            break;
          case 4: // Fast splashing streaks
            baseSpeed = 2.5 + Math.random() * 1.5;
            baseWidth = 0.7 + Math.random() * 1.2;
            baseLength = 120 + Math.random() * 120;
            opacityMultiplier = 0.14;
            break;
          case 5: // Shimmering highlights
            baseSpeed = 2.0 + Math.random() * 1.5;
            baseWidth = 0.8 + Math.random() * 1.5;
            baseLength = 80 + Math.random() * 80;
            opacityMultiplier = 0.18;
            break;
        }

        const colorTypes: ('blue' | 'ocean' | 'turquoise' | 'white')[] = ['blue', 'ocean', 'turquoise', 'white'];
        const colorType = colorTypes[Math.floor(Math.random() * colorTypes.length)];

        streams.push({
          x: Math.random() * 100,
          y: Math.random() * -height - (Math.random() * 400),
          speed: baseSpeed,
          width: baseWidth,
          length: baseLength,
          opacity: (0.12 + Math.random() * 0.3) * opacityMultiplier,
          colorType,
          sineAmplitude: (layer === 3 || layer === 4) && !isPerformanceThrottled ? 3 + Math.random() * 8 : 0, 
          sineFrequency: 120 + Math.random() * 120,
          phase: Math.random() * Math.PI * 2,
          layer,
          lastPulse: Math.random()
        });
      }
    };

    // First build invocation
    handleResize();
    rebuildStreams();

    // Spawn foams at cascade impact zones
    const spawnBottomFoam = (x: number, y: number, pLayer: number) => {
      if (reducedMotion) return; // Disallow particles completely in accessibility reduce mode
      
      const maxAllowedParticles = Math.floor((isPerformanceThrottled ? 40 : 150) * particleCountMultiplier);
      if (particles.length > maxAllowedParticles) return;

      const colorsKeys: ('blue' | 'turquoise' | 'white')[] = ['blue', 'turquoise', 'white'];
      const colorType = colorsKeys[Math.floor(Math.random() * colorsKeys.length)];

      particles.push({
        x: x + (Math.random() * 24 - 12),
        y: y - (Math.random() * 8),
        vx: (Math.random() * 1.2 - 0.6) * (pLayer * 0.4),
        vy: -(0.4 + Math.random() * 1.2) * (pLayer * 0.4),
        size: 0.4 + Math.random() * (1.8 + pLayer * 0.4),
        alpha: 0.12 + Math.random() * 0.25,
        colorType,
        life: 0,
        maxLife: 30 + Math.random() * 30
      });
    };

    // Spawn light weight ambient specs
    const spawnFloatingParticle = () => {
      if (reducedMotion || isPerformanceThrottled) return;
      
      const maxAllowedParticles = Math.floor(90 * particleCountMultiplier);
      if (particles.length > maxAllowedParticles) return;
      if (Math.random() > 0.12) return;

      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: Math.random() * 0.3 - 0.15,
        vy: 0.2 + Math.random() * 0.5,
        size: 0.8 + Math.random() * 2,
        alpha: 0.04 + Math.random() * 0.12,
        colorType: 'white',
        life: 0,
        maxLife: 150 + Math.random() * 120
      });
    };

    // --- High Perf Heuristic: Automatic frame analyzer ---
    let frameTimes: number[] = [];
    let lastTime = performance.now();
    let sampleCounter = 0;
    let throttleThresholdMet = false;

    // Inside render loop
    const animate = () => {
      const now = performance.now();
      const delta = now - lastTime;
      lastTime = now;

      // Track frame times to compute average FPS dynamically
      if (frameTimes.length < 100) {
        frameTimes.push(delta);
      } else {
        frameTimes.shift();
        frameTimes.push(delta);
      }

      // Every 110 frames, perform structural capability analysis
      sampleCounter++;
      if (sampleCounter > 110 && !throttleThresholdMet) {
        sampleCounter = 0;
        const averageFrameTime = frameTimes.reduce((a, b) => a + b, 0) / frameTimes.length;
        // True lag threshold is anything taking longer than 24.5ms per frame (> 3 consecutive lag samples)
        if (averageFrameTime > 24.5) {
          setIsPerformanceThrottled(true);
          throttleThresholdMet = true; // prevent re-entrant loops
        }
      }

      ctx.clearRect(0, 0, width, height);

      // Only spawn background floating particles when performance allows
      if (!isPerformanceThrottled && !reducedMotion) {
        spawnFloatingParticle();
      }

      // Sequence stream depths correctly
      for (let activeL = 1; activeL <= 5; activeL++) {
        streams.forEach((stream) => {
          if (stream.layer !== activeL) return;

          // Compute parallax offset
          const parallaxFactor = 0.02 * stream.layer;
          const scrollOffset = scrollYRef.current * parallaxFactor;
          
          let pixelX = (stream.x / 100) * width;
          let currentY = stream.y + scrollOffset;

          // Apply subtle physics-mouse force fields
          if (mouseRef.current.active && !reducedMotion && !isPerformanceThrottled) {
            const dx = pixelX - mouseRef.current.x;
            const dy = (currentY + stream.length / 2) - mouseRef.current.y;
            const dist = Math.sqrt(dx * dx + dy * dy);

            if (dist < 180) {
              const swayPower = (1 - dist / 180) * 10;
              pixelX += dx > 0 ? swayPower : -swayPower;
            }
          }

          // Fall speed scaling based on prefers-reduced-motion
          // If reduced motion is activated, drift with an extremely slow (10% standard weight) motion
          const currentSpeed = reducedMotion ? stream.speed * 0.08 : stream.speed;
          stream.y += currentSpeed;

          // Recirculate stream elements
          if (stream.y - stream.length > height) {
            stream.y = -stream.length - 80 - (Math.random() * 200);
            stream.x = Math.random() * 100;
          }

          if (currentY + stream.length < 0 || currentY > height) return;

          ctx.beginPath();
          ctx.lineWidth = stream.width;
          
          const alphaHex = stream.opacity.toFixed(3);
          const colorPrefix = colors[stream.colorType];
          ctx.strokeStyle = `${colorPrefix}${alphaHex})`;

          // Disable wavy animations on slow devices, or if motion reduction requested
          if (stream.sineAmplitude > 0 && !isPerformanceThrottled && !reducedMotion) {
            const startY = Math.max(0, currentY);
            const endY = Math.min(height, currentY + stream.length);
            
            ctx.moveTo(
              pixelX + Math.sin(startY / stream.sineFrequency + stream.phase) * stream.sineAmplitude,
              startY
            );

            const step = isMobile ? 36 : 24;
            for (let drawingY = startY + step; drawingY <= endY; drawingY += step) {
              const xOffset = Math.sin(drawingY / stream.sineFrequency + stream.phase) * stream.sineAmplitude;
              ctx.lineTo(pixelX + xOffset, drawingY);
            }
          } else {
            ctx.moveTo(pixelX, Math.max(0, currentY));
            ctx.lineTo(pixelX, Math.min(height, currentY + stream.length));
          }

          ctx.lineCap = 'round';
          ctx.stroke();

          // Spawn collision splashes
          if (!reducedMotion) {
            const splashTriggerY = height * 0.9 + (stream.x * 0.4) % (height * 0.08);
            if (currentY + stream.length > splashTriggerY && currentY < splashTriggerY + 40) {
              const probability = isPerformanceThrottled ? 0.03 : isMobile ? 0.06 : 0.18;
              if (Math.random() < probability) {
                spawnBottomFoam(pixelX, splashTriggerY, stream.layer);
              }
            }
          }
        });
      }

      // Draw splash particles
      if (!reducedMotion) {
        for (let pIdx = particles.length - 1; pIdx >= 0; pIdx--) {
          const p = particles[pIdx];
          p.life++;
          p.x += p.vx;
          p.y += p.vy;
          p.vy += 0.015; // light gravity drift
          p.alpha = (1 - p.life / p.maxLife) * p.alpha;

          if (p.life >= p.maxLife || p.x < 0 || p.x > width || p.y > height) {
            particles.splice(pIdx, 1);
            continue;
          }

          ctx.fillStyle = `${colors[p.colorType]}${p.alpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
    };
  }, [reducedMotion, isPerformanceThrottled]);

  // Hook performance state to rebuild if user context alters
  useEffect(() => {
    // If dynamic throttle was activated, rebuild stream coordinates instantly to match performance mode
    if (isPerformanceThrottled) {
      console.log('Cascade dynamic performance scaling activated.');
    }
  }, [isPerformanceThrottled]);

  return (
    <>
      {/* 
        Background Canvas:
        Level 2 of the Smart Stacking Hierarchy: Mounted on absolute background layer (-z-50)
        completely non-blocking to all layout clicking interfaces.
      */}
      <canvas
        ref={canvasRef}
        id="premium-waterfall-cascade"
        className="fixed inset-0 w-screen h-screen pointer-events-none -z-50 block bg-[#030304]"
        style={{ mixBlendMode: 'screen' }}
      />
      
      {/* 
        Level 3: The Legibility Screen / Matte Black translucent sheet
        Placed at z-index -40, sitting perfectly over the cascade canvas to enforce comfortable reading contrast.
      */}
      <div 
        id="waterfall-legibility-screen"
        className="fixed inset-0 bg-black/8 pointer-events-none -z-40 backdrop-brightness-[0.93] transition-all duration-300"
      />
    </>
  );
}

