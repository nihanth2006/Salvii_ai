const MicButton = ({ listening, startListening, stopListening }) => {
  return (
    <button
      onClick={listening ? stopListening : startListening}
      style={{
        padding: "16px 48px",
        fontSize: "16px",
        fontWeight: "700",
        borderRadius: "14px",
        border: listening ? "1px solid rgba(244, 114, 114, 0.3)" : "1px solid rgba(102, 204, 153, 0.3)",
        cursor: "pointer",
        background: listening 
          ? "linear-gradient(135deg, #f08080 0%, #d9534f 100%)" 
          : "linear-gradient(135deg, #66cc99 0%, #52b788 100%)",
        color: "white",
        fontFamily: '"Playfair Display", serif',
        transition: "all 0.3s ease",
        boxShadow: listening
          ? "0 6px 20px rgba(209, 83, 83, 0.3)"
          : "0 6px 20px rgba(102, 204, 153, 0.3)",
      }}
      onMouseEnter={(e) => {
        e.target.style.transform = "translateY(-2px)";
        e.target.style.boxShadow = listening
          ? "0 8px 28px rgba(209, 83, 83, 0.4)"
          : "0 8px 28px rgba(102, 204, 153, 0.4)";
      }}
      onMouseLeave={(e) => {
        e.target.style.transform = "translateY(0)";
        e.target.style.boxShadow = listening
          ? "0 6px 20px rgba(209, 83, 83, 0.3)"
          : "0 6px 20px rgba(102, 204, 153, 0.3)";
      }}
    >
      {listening ? "Stop 🎙️" : "Start 🎤"}
    </button>
  );
};

export default MicButton;
