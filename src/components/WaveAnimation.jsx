const WaveAnimation = ({ listening }) => {
  return (
    <div style={styles.container}>
      {listening && (
        <>
          <svg viewBox="0 0 1200 200" style={styles.svg} preserveAspectRatio="xMidYMid meet">
            <defs>
              <linearGradient id="waveGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" style={{ stopColor: "#00d9ff", stopOpacity: 1 }} />
                <stop offset="25%" style={{ stopColor: "#0088ff", stopOpacity: 1 }} />
                <stop offset="50%" style={{ stopColor: "#6600ff", stopOpacity: 1 }} />
                <stop offset="75%" style={{ stopColor: "#ff00ff", stopOpacity: 1 }} />
                <stop offset="100%" style={{ stopColor: "#ff0088", stopOpacity: 1 }} />
              </linearGradient>
            </defs>
            <path
              d="M0,100 Q150,50 300,100 T600,100 T900,100 T1200,100"
              fill="none"
              stroke="url(#waveGradient)"
              strokeWidth="4"
              style={styles.wave1}
            />
            <path
              d="M0,110 Q150,70 300,110 T600,110 T900,110 T1200,110"
              fill="none"
              stroke="url(#waveGradient)"
              strokeWidth="3"
              opacity="0.6"
              style={styles.wave2}
            />
            <path
              d="M0,90 Q150,40 300,90 T600,90 T900,90 T1200,90"
              fill="none"
              stroke="url(#waveGradient)"
              strokeWidth="2"
              opacity="0.4"
              style={styles.wave3}
            />
          </svg>
        </>
      )}
    </div>
  );
};

const styles = {
  container: {
    height: "100px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    width: "100%",
    marginTop: "10px",
  },
  svg: {
    width: "100%",
    height: "100%",
    filter: "drop-shadow(0 0 15px rgba(0, 217, 255, 0.6)) drop-shadow(0 0 25px rgba(255, 0, 136, 0.4))",
  },
  wave1: {
    animation: "wave 3s ease-in-out infinite",
  },
  wave2: {
    animation: "wave 3.5s ease-in-out infinite",
  },
  wave3: {
    animation: "wave 2.5s ease-in-out infinite",
  },
};

export default WaveAnimation;
