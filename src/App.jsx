import { useState, useEffect, useRef } from "react";
import MicButton from "./components/MicButton";
import LiveTranscript from "./components/LiveTranscript";
import WaveAnimation from "./components/WaveAnimation";
import LandingPage from "./components/LandingPage";

export default function App() {
  const [transcript, setTranscript] = useState("");
  const [fullTranscript, setFullTranscript] = useState("");
  const [isListening, setIsListening] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [error, setError] = useState("");
  const [showLanding, setShowLanding] = useState(true);

  const recognitionRef = useRef(null);
  const transcriptDisplayRef = useRef(null);

  // Initialize Speech Recognition
  useEffect(() => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setError("Speech Recognition API not supported");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.lang = "en-US";

    recognition.onresult = (event) => {
      let interim = "";

      for (let i = event.resultIndex; i < event.results.length; i++) {
        const text = event.results[i][0].transcript;
        if (event.results[i].isFinal) {
          setFullTranscript((prev) => (prev ? prev + " " + text : text));
        } else {
          interim += text;
        }
      }

      setTranscript(interim);
    };

    recognition.onerror = (event) => {
      setError("Microphone error: " + event.error);
      setIsListening(false);
    };

    recognition.onend = () => {
      setIsListening(false);
    };

    recognitionRef.current = recognition;

    return () => recognition.stop();
  }, []);

  // Auto scroll
  useEffect(() => {
    if (transcriptDisplayRef.current) {
      transcriptDisplayRef.current.scrollTop =
        transcriptDisplayRef.current.scrollHeight;
    }
  }, [fullTranscript, transcript]);

  const startListening = () => {
    if (!recognitionRef.current) return;
    setError("");
    setIsListening(true);
    try {
      recognitionRef.current.start();
    } catch {}
  };

  const stopListening = () => {
    try {
      recognitionRef.current.stop();
    } catch {}
    setIsListening(false);
  };

  const clearTranscript = () => {
    setTranscript("");
    setFullTranscript("");
    setError("");
  };

  const downloadTranscript = () => {
    if (!fullTranscript.trim()) {
      setError("No transcript to download");
      return;
    }

    const a = document.createElement("a");
    a.href =
      "data:text/plain;charset=utf-8," + encodeURIComponent(fullTranscript);
    a.download = "transcript.txt";
    a.click();
  };

  return (
    <>
      {showLanding && <LandingPage onStart={() => setShowLanding(false)} />}

      {!showLanding && (
        <div
          className="app-container"
          style={{
            position: "relative",
            background: isDarkMode
              ? "linear-gradient(135deg, #0a0a0a, #1a1a1a)"
              : "",
          }}
        >
          {/* Theme Toggle */}
          <button
            onClick={() => setIsDarkMode(!isDarkMode)}
            style={{
              position: "fixed",
              top: "30px",
              right: "30px",
              width: "50px",
              height: "50px",
              borderRadius: "12px",
              border: "2px solid rgba(102, 204, 153, 0.5)",
              background: isDarkMode ? "rgba(20, 20, 20, 0.8)" : "rgba(255, 255, 255, 0.9)",
              color: isDarkMode ? "#66cc99" : "#1a1a1a",
              fontSize: "24px",
              cursor: "pointer",
              transition: "all 0.3s ease",
              backdropFilter: "blur(10px)",
              zIndex: 10000,
              boxShadow: isDarkMode 
                ? "0 4px 12px rgba(102, 204, 153, 0.3)" 
                : "0 4px 12px rgba(102, 204, 153, 0.2)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: 0,
            }}
            onMouseEnter={(e) => {
              e.target.style.transform = "scale(1.1)";
              e.target.style.boxShadow = isDarkMode 
                ? "0 6px 16px rgba(102, 204, 153, 0.5)" 
                : "0 6px 16px rgba(102, 204, 153, 0.4)";
            }}
            onMouseLeave={(e) => {
              e.target.style.transform = "scale(1)";
              e.target.style.boxShadow = isDarkMode 
                ? "0 4px 12px rgba(102, 204, 153, 0.3)" 
                : "0 4px 12px rgba(102, 204, 153, 0.2)";
            }}
          >
            {isDarkMode ? "☀️" : "🌙"}
          </button>

          {/* LEFT */}
          <div
            className="left-panel"
            data-dark={isDarkMode}
            style={{ background: isDarkMode ? "#111" : "" }}
          >
            <h1>🎙️ Live Voice to Text</h1>

            <MicButton
              listening={isListening}
              startListening={startListening}
              stopListening={stopListening}
            />

            <LiveTranscript text={transcript} />

            <div className="button-group">
              <button onClick={downloadTranscript}>⬇️ Download</button>
              <button onClick={clearTranscript}>🗑️ Clear</button>
            </div>

            <WaveAnimation listening={isListening} />

            <div style={{ textAlign: "center", marginTop: "auto" }}>
              <h3>🌊 Salvii AI</h3>
              <p>Powered by Speech Recognition</p>
            </div>
          </div>

          {/* RIGHT */}
          <div
            className="right-panel"
            data-dark={isDarkMode}
            style={{ background: isDarkMode ? "#111" : "" }}
          >
            <h2>📄 Full Transcript</h2>

            {error && <div style={{ color: "red" }}>{error}</div>}

            {isListening && <div>🔴 Recording...</div>}

            <div
              ref={transcriptDisplayRef}
              className="transcript-display"
            >
              {fullTranscript || "Click Start to begin..."}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
