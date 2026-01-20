const LiveTranscript = ({ text, isDarkMode }) => {
  return (
    <div style={isDarkMode ? { ...styles.box, ...darkStyles.box } : styles.box}>
      <h3 style={isDarkMode ? { ...styles.title, ...darkStyles.title } : styles.title}>Live Transcript:</h3>
      <p style={isDarkMode ? { ...styles.text, ...darkStyles.text } : styles.text}>{text || "Start speaking..."}</p>
    </div>
  );
};

const styles = {
  box: {
    background: "linear-gradient(135deg, #f8fbf7 0%, #f0fdf4 100%)",
    padding: "28px",
    borderRadius: "16px",
    minHeight: "100px",
    display: "flex",
    flexDirection: "column",
    border: "1px solid rgba(102, 204, 153, 0.15)",
    boxShadow: "inset 0 2px 6px rgba(102, 204, 153, 0.03)",
  },
  title: {
    margin: "0 0 12px 0",
    fontSize: "14px",
    fontWeight: "700",
    fontFamily: '"Playfair Display", serif',
    color: "#1a1a1a",
    textTransform: "uppercase",
    letterSpacing: "0.5px",
  },
  text: {
    margin: 0,
    fontSize: "14px",
    color: "#2d3436",
    fontFamily: '"Playfair Display", serif',
    lineHeight: "1.8",
  },
};

const darkStyles = {
  box: {
    background: "rgba(30, 30, 30, 0.9)",
    border: "1px solid rgba(102, 204, 153, 0.2)",
    boxShadow: "inset 0 2px 6px rgba(0, 0, 0, 0.5)",
  },
  title: {
    color: "#ffffff",
  },
  text: {
    color: "#e0e0e0",
  },
};

export default LiveTranscript;
