export default function LandingPage({ onStart }) {
  return (
    <>
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        @keyframes twinkle {
          0%, 100% { opacity: 0.3; }
          50% { opacity: 1; }
        }
        
        @keyframes pulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.1); }
        }
        
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
      `}</style>
      
      <div style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        background: "linear-gradient(135deg, #001a0a 0%, #003d1a 30%, #1a1a1a 60%, #0a0a0a 100%)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 9999,
        overflow: "hidden",
      }}>
        {/* Background overlay */}
        <div style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          background: `radial-gradient(circle at 20% 50%, rgba(102, 204, 153, 0.15) 0%, transparent 50%),
                       radial-gradient(circle at 80% 50%, rgba(74, 222, 128, 0.08) 0%, transparent 50%)`,
          pointerEvents: "none",
        }}></div>

        {/* Main content */}
        <div style={{
          position: "relative",
          zIndex: 10,
          textAlign: "center",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          width: "100%",
          height: "100%",
          padding: "40px 20px",
          maxWidth: "900px",
          animation: "fadeIn 0.8s ease-out",
        }}>
          {/* Hero Visual Section */}
          <div style={{
            width: "100%",
            height: "300px",
            marginBottom: "40px",
            position: "relative",
            overflow: "hidden",
            borderRadius: "20px",
            background: "linear-gradient(180deg, #1a0033 0%, #003d66 25%, #1a3a2a 50%, #664400 75%, #221100 100%)",
            animation: "slideUp 0.8s ease-out 0.1s both",
          }}>
            {/* Stars */}
            <div style={{
              position: "absolute",
              width: "3px",
              height: "3px",
              background: "#ffffff",
              borderRadius: "50%",
              top: "20%",
              left: "15%",
              opacity: 0.7,
              animation: "twinkle 3s ease-in-out infinite",
            }}></div>
            <div style={{
              position: "absolute",
              width: "2px",
              height: "2px",
              background: "#ffffff",
              borderRadius: "50%",
              top: "15%",
              left: "80%",
              opacity: 0.5,
              animation: "twinkle 2s ease-in-out infinite 0.5s",
            }}></div>
            
            {/* Moon */}
            <div style={{
              position: "absolute",
              width: "80px",
              height: "80px",
              background: "radial-gradient(circle at 35% 35%, rgba(255, 200, 100, 0.8), rgba(255, 150, 50, 0.4))",
              borderRadius: "50%",
              top: "30px",
              right: "40px",
              boxShadow: "0 0 40px rgba(255, 150, 50, 0.4)",
              animation: "float 4s ease-in-out infinite",
            }}></div>

            {/* Desert Sand */}
            <div style={{
              position: "absolute",
              bottom: "60px",
              left: 0,
              width: "100%",
              height: "120px",
              background: "linear-gradient(180deg, rgba(200, 140, 80, 0.6) 0%, rgba(160, 100, 40, 0.8) 100%)",
              clipPath: "polygon(0% 50%, 5% 45%, 10% 55%, 15% 40%, 20% 50%, 25% 45%, 30% 55%, 35% 40%, 40% 50%, 45% 45%, 50% 55%, 55% 40%, 60% 50%, 65% 45%, 70% 55%, 75% 40%, 80% 50%, 85% 45%, 90% 55%, 95% 40%, 100% 50%, 100% 100%, 0% 100%)",
            }}></div>

            {/* Waves */}
            <svg style={{
              position: "absolute",
              bottom: "40px",
              left: 0,
              width: "100%",
              height: "80px",
            }} viewBox="0 0 1200 80" preserveAspectRatio="none">
              <defs>
                <linearGradient id="waveGrad1" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" style={{ stopColor: "#0066cc", stopOpacity: 0.4 }} />
                  <stop offset="50%" style={{ stopColor: "#6600cc", stopOpacity: 0.4 }} />
                  <stop offset="100%" style={{ stopColor: "#0066cc", stopOpacity: 0.4 }} />
                </linearGradient>
              </defs>
              <path d="M0,40 Q300,10 600,40 T1200,40 L1200,80 L0,80 Z" fill="url(#waveGrad1)" style={{ animation: "float 6s ease-in-out infinite" }} />
              <path d="M0,50 Q300,25 600,50 T1200,50 L1200,80 L0,80 Z" fill="rgba(102, 200, 255, 0.2)" style={{ animation: "float 8s ease-in-out infinite 1s" }} />
            </svg>
          </div>

          {/* Title */}
          <h1 style={{
            fontSize: "64px",
            fontWeight: "800",
            margin: "0 0 16px 0",
            color: "#ffffff",
            fontFamily: '"Playfair Display", serif',
            letterSpacing: "-2px",
            animation: "slideUp 0.8s ease-out 0.2s both",
          }}>
            Salvii AI
          </h1>

          {/* Subtitle */}
          <p style={{
            fontSize: "28px",
            color: "#e0e0e0",
            margin: "0 0 12px 0",
            fontFamily: '"Playfair Display", serif',
            fontWeight: "600",
            animation: "slideUp 0.8s ease-out 0.3s both",
          }}>
            Transform Your Voice Into Text
          </p>

          {/* Tagline */}
          <p style={{
            fontSize: "16px",
            color: "#b0b0b0",
            margin: "0 0 60px 0",
            fontFamily: '"Playfair Display", serif',
            animation: "slideUp 0.8s ease-out 0.4s both",
          }}>
            Powered by Advanced Speech Recognition
          </p>

          {/* Features Grid */}
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "20px",
            width: "100%",
            marginBottom: "60px",
            animation: "slideUp 0.8s ease-out 0.5s both",
          }}>
            <div style={{
              padding: "24px 16px",
              background: "rgba(255, 255, 255, 0.05)",
              borderRadius: "12px",
              border: "1px solid rgba(102, 204, 153, 0.2)",
              backdropFilter: "blur(10px)",
            }}>
              <div style={{ fontSize: "32px", marginBottom: "12px" }}>🎤</div>
              <p style={{ color: "#e0e0e0", fontSize: "14px", margin: 0, fontFamily: '"Playfair Display", serif' }}>Real-time</p>
            </div>
            <div style={{
              padding: "24px 16px",
              background: "rgba(255, 255, 255, 0.05)",
              borderRadius: "12px",
              border: "1px solid rgba(102, 204, 153, 0.2)",
              backdropFilter: "blur(10px)",
            }}>
              <div style={{ fontSize: "32px", marginBottom: "12px" }}>⚡</div>
              <p style={{ color: "#e0e0e0", fontSize: "14px", margin: 0, fontFamily: '"Playfair Display", serif' }}>Lightning Fast</p>
            </div>
            <div style={{
              padding: "24px 16px",
              background: "rgba(255, 255, 255, 0.05)",
              borderRadius: "12px",
              border: "1px solid rgba(102, 204, 153, 0.2)",
              backdropFilter: "blur(10px)",
            }}>
              <div style={{ fontSize: "32px", marginBottom: "12px" }}>💾</div>
              <p style={{ color: "#e0e0e0", fontSize: "14px", margin: 0, fontFamily: '"Playfair Display", serif' }}>Easy Export</p>
            </div>
          </div>

          {/* CTA Button */}
          <button
            onClick={onStart}
            style={{
              padding: "18px 48px",
              fontSize: "18px",
              fontWeight: "700",
              fontFamily: '"Playfair Display", serif',
              color: "#ffffff",
              background: "linear-gradient(135deg, #66cc99 0%, #52b788 100%)",
              border: "2px solid rgba(102, 204, 153, 0.5)",
              borderRadius: "14px",
              cursor: "pointer",
              transition: "all 0.3s ease",
              boxShadow: "0 0 30px rgba(102, 204, 153, 0.4)",
              marginBottom: "40px",
              animation: "slideUp 0.8s ease-out 0.6s both, pulse 2s ease-in-out 1s infinite",
              letterSpacing: "0.5px",
            }}
            onMouseEnter={(e) => {
              e.target.style.transform = "scale(1.05)";
              e.target.style.boxShadow = "0 0 40px rgba(102, 204, 153, 0.6), 0 0 60px rgba(102, 204, 153, 0.4)";
            }}
            onMouseLeave={(e) => {
              e.target.style.transform = "scale(1)";
              e.target.style.boxShadow = "0 0 30px rgba(102, 204, 153, 0.4)";
            }}
          >
            Try Now →
          </button>
        </div>
      </div>
    </>
  );
}

const styles = {
  container: {
    position: "fixed",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    background: "linear-gradient(135deg, #001a0a 0%, #003d1a 30%, #1a1a1a 60%, #0a0a0a 100%)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 9999,
    overflow: "hidden",
  },

  backgroundOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    background: `radial-gradient(circle at 20% 50%, rgba(102, 204, 153, 0.15) 0%, transparent 50%),
                 radial-gradient(circle at 80% 50%, rgba(74, 222, 128, 0.08) 0%, transparent 50%),
                 radial-gradient(circle at 50% 0%, rgba(102, 204, 153, 0.1) 0%, transparent 40%)`,
    pointerEvents: "none",
  },

  content: {
    position: "relative",
    zIndex: 10,
    textAlign: "center",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    width: "100%",
    height: "100%",
    padding: "40px 20px",
    maxWidth: "800px",
    animation: "fadeIn 0.8s ease-out",
  },

  stars: {
    position: "absolute",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
  },

  star: {
    position: "absolute",
    fontSize: "32px",
    animation: "twinkle 3s ease-in-out infinite",
  },

  titleSection: {
    marginBottom: "60px",
    animation: "slideUp 0.8s ease-out 0.2s both",
  },

  title: {
    fontSize: "clamp(48px, 10vw, 80px)",
    fontWeight: "800",
    margin: "0 0 16px 0",
    color: "#ffffff",
    fontFamily: '"Playfair Display", serif',
    letterSpacing: "-2px",
    background: "linear-gradient(135deg, #66cc99 0%, #52b788 50%, #4ae0a4 100%)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    backgroundClip: "text",
    textShadow: "0 4px 20px rgba(102, 204, 153, 0.3)",
  },

  subtitle: {
    fontSize: "clamp(20px, 4vw, 32px)",
    color: "#e0e0e0",
    margin: "0 0 12px 0",
    fontFamily: '"Playfair Display", serif',
    fontWeight: "600",
    letterSpacing: "-0.5px",
  },

  tagline: {
    fontSize: "clamp(14px, 2.5vw, 18px)",
    color: "#b0b0b0",
    margin: "0",
    fontFamily: '"Playfair Display", serif',
    fontWeight: "400",
    letterSpacing: "0.5px",
  },

  featuresGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
    gap: "20px",
    width: "100%",
    marginBottom: "60px",
    animation: "slideUp 0.8s ease-out 0.4s both",
  },

  featureCard: {
    padding: "24px 16px",
    background: "rgba(255, 255, 255, 0.05)",
    borderRadius: "12px",
    border: "1px solid rgba(102, 204, 153, 0.2)",
    backdropFilter: "blur(10px)",
    transition: "all 0.3s ease",
    cursor: "pointer",
  },

  featureIcon: {
    fontSize: "32px",
    display: "block",
    marginBottom: "12px",
  },

  featureText: {
    color: "#e0e0e0",
    fontSize: "14px",
    fontWeight: "600",
    margin: "0",
    fontFamily: '"Playfair Display", serif',
  },

  ctaButton: {
    padding: "18px 48px",
    fontSize: "18px",
    fontWeight: "700",
    fontFamily: '"Playfair Display", serif',
    color: "#ffffff",
    background: "linear-gradient(135deg, #66cc99 0%, #52b788 100%)",
    border: "2px solid rgba(102, 204, 153, 0.5)",
    borderRadius: "14px",
    cursor: "pointer",
    transition: "all 0.3s ease",
    boxShadow: "0 0 30px rgba(102, 204, 153, 0.4), 0 0 50px rgba(102, 204, 153, 0.2)",
    marginBottom: "40px",
    animation: "slideUp 0.8s ease-out 0.6s both, pulse 2s ease-in-out 1s infinite",
    letterSpacing: "0.5px",
  },

  wavesContainer: {
    position: "absolute",
    bottom: 0,
    left: 0,
    width: "100%",
    height: "120px",
    opacity: 0.6,
  },

  waveSvg: {
    width: "100%",
    height: "100%",
    animation: "float 4s ease-in-out infinite",
  },
};
