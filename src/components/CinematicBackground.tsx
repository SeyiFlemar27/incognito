import { useEffect, useRef, useState } from 'react';

const CinematicBackground = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoLoaded, setVideoLoaded] = useState(false);
  const [videoError, setVideoError] = useState(false);

  // Premium fashion videos - cinematic, slow motion, minimal aesthetic
  const videoSources = [
    'https://videos.pexels.com/video-files/6192930/6192930-uhd_2560_1440_24fps.mp4',
    'https://videos.pexels.com/video-files/4488643/4488643-hd_1920_1080_25fps.mp4',
    'https://videos.pexels.com/video-files/3327890/3327890-uhd_2560_1440_30fps.mp4',
    'https://videos.pexels.com/video-files/4817991/4817991-uhd_2560_1440_25fps.mp4'
  ];

  const [currentVideoIndex, setCurrentVideoIndex] = useState(0);

  const handleVideoError = () => {
    if (currentVideoIndex < videoSources.length - 1) {
      setCurrentVideoIndex(prev => prev + 1);
    } else {
      setVideoError(true);
    }
  };

  const handleVideoLoaded = () => {
    setVideoLoaded(true);
    if (videoRef.current) {
      videoRef.current.play().catch(() => {
        // Autoplay may be blocked
      });
    }
  };

  // Canvas overlay for atmospheric effects
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId: number;
    let time = 0;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    resize();
    window.addEventListener('resize', resize);

    interface Particle {
      x: number;
      y: number;
      size: number;
      speedX: number;
      speedY: number;
      opacity: number;
    }

    const particles: Particle[] = [];
    for (let i = 0; i < 60; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 2 + 0.5,
        speedX: (Math.random() - 0.5) * 0.3,
        speedY: (Math.random() - 0.5) * 0.2 - 0.1,
        opacity: Math.random() * 0.4 + 0.1
      });
    }

    const animate = () => {
      time++;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw light beams
      const beamPositions = [0.2, 0.5, 0.8];
      beamPositions.forEach((pos, i) => {
        const beamOpacity = Math.sin(time * 0.002 + i * 2) * 0.03 + 0.03;
        const gradient = ctx.createLinearGradient(
          canvas.width * pos - 100, 0,
          canvas.width * pos + 100, 0
        );
        gradient.addColorStop(0, 'rgba(200, 195, 185, 0)');
        gradient.addColorStop(0.5, `rgba(200, 195, 185, ${beamOpacity})`);
        gradient.addColorStop(1, 'rgba(200, 195, 185, 0)');
        ctx.fillStyle = gradient;
        ctx.fillRect(canvas.width * pos - 100, 0, 200, canvas.height);
      });

      // Draw floating dust particles
      particles.forEach(p => {
        p.x += p.speedX;
        p.y += p.speedY;

        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${p.opacity})`;
        ctx.fill();
      });

      animationId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <div className="absolute inset-0 w-full h-full overflow-hidden">
      {/* Video Background */}
      {!videoError && (
        <video
          ref={videoRef}
          key={currentVideoIndex}
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${
            videoLoaded ? 'opacity-100' : 'opacity-0'
          }`}
          src={videoSources[currentVideoIndex]}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          onCanPlayThrough={handleVideoLoaded}
          onError={handleVideoError}
          style={{
            filter: 'grayscale(30%) contrast(1.1) brightness(0.7)',
          }}
        />
      )}

      {/* Animated Gradient Fallback */}
      <div 
        className={`absolute inset-0 transition-opacity duration-1000 ${
          videoLoaded && !videoError ? 'opacity-0' : 'opacity-100'
        }`}
        style={{
          background: 'linear-gradient(135deg, #1a1918 0%, #252422 30%, #1f1e1c 60%, #181716 100%)',
        }}
      >
        {/* Animated gradient blobs */}
        <div 
          className="absolute inset-0"
          style={{
            background: 'radial-gradient(ellipse at 30% 50%, rgba(80, 75, 70, 0.4) 0%, transparent 50%)',
            animation: 'pulse 4s ease-in-out infinite',
          }}
        />
        <div 
          className="absolute inset-0"
          style={{
            background: 'radial-gradient(ellipse at 70% 60%, rgba(60, 55, 50, 0.3) 0%, transparent 40%)',
            animation: 'pulse 6s ease-in-out infinite 2s',
          }}
        />
        
        {/* Animated silhouette shapes */}
        <div className="absolute inset-0 overflow-hidden">
          <div 
            className="absolute w-64 h-96 rounded-full blur-3xl"
            style={{
              background: 'rgba(100, 95, 85, 0.2)',
              left: '20%',
              top: '30%',
              animation: 'float 8s ease-in-out infinite',
            }}
          />
          <div 
            className="absolute w-48 h-80 rounded-full blur-3xl"
            style={{
              background: 'rgba(80, 75, 70, 0.15)',
              right: '25%',
              top: '20%',
              animation: 'float 10s ease-in-out infinite 1s',
            }}
          />
        </div>
      </div>

      {/* Dark overlay for text readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-black/60" />
      
      {/* Radial vignette */}
      <div 
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(ellipse at center, transparent 0%, rgba(0,0,0,0.5) 100%)',
        }}
      />

      {/* Cinematic letterbox bars */}
      <div className="absolute top-0 left-0 right-0 h-12 bg-gradient-to-b from-black/70 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-12 bg-gradient-to-t from-black/70 to-transparent" />

      {/* Canvas overlay for particles and light beams */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none"
        style={{ mixBlendMode: 'screen' }}
      />

      {/* Subtle scan lines for film effect */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-[0.015]"
        style={{
          backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(255,255,255,0.05) 2px, rgba(255,255,255,0.05) 4px)',
        }}
      />

      {/* CSS Animations */}
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0) translateX(0); }
          50% { transform: translateY(-30px) translateX(20px); }
        }
        @keyframes pulse {
          0%, 100% { opacity: 0.3; }
          50% { opacity: 0.6; }
        }
      `}</style>
    </div>
  );
};

export default CinematicBackground;
