const Controls = ({ text, clearText }) => {
  const downloadText = () => {
    if (!text) return;

    const blob = new Blob([text], { type: "text/plain" });
    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = "transcript.txt";
    a.click();

    URL.revokeObjectURL(url);
  };

  return (
    <div style={styles.container}>
      <button onClick={downloadText} style={styles.btn}>
        ⬇️ Download
      </button>

      <button
        onClick={clearText}
        style={{ ...styles.btn, background: "#ef4444" }}
      >
        🗑️ Clear
      </button>
    </div>
  );
};

const styles = {
  container: {
    display: "flex",
    gap: "15px",
    marginTop: "10px",
  },
  btn: {
    padding: "10px 20px",
    borderRadius: "8px",
    border: "none",
    cursor: "pointer",
    background: "#3b82f6",
    color: "white",
    fontSize: "16px",
  },
};

export default Controls;
