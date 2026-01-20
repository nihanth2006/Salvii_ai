import { useState, useRef, useEffect } from "react";
import MicButton from "../components/MicButton";
import WaveAnimation from "../components/WaveAnimation";
import LiveTranscript from "../components/LiveTranscript";
import Controls from "../components/ControlsTemp";
import "../index.css";

const Home = () => {
  const [listening, setListening] = useState(false);
  const [text, setText] = useState("");
  const recognitionRef = useRef(null);
  const transcriptRef = useRef(null);

  useEffect(() => {
    if (transcriptRef.current) {
      transcriptRef.current.scrollTop =
        transcriptRef.current.scrollHeight;
    }
  }, [text]);

  const startListening = () => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert("Speech Recognition not supported");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.lang = "en-US";

    recognition.onresult = (event) => {
      let transcript = "";
      for (let i = 0; i < event.results.length; i++) {
        transcript += event.results[i][0].transcript;
      }
      setText(transcript);
    };

    recognition.start();
    recognitionRef.current = recognition;
    setListening(true);
  };

  const stopListening = () => {
    recognitionRef.current?.stop();
    setListening(false);
  };

  const clearText = () => setText("");

  return (
    <div className="app-container">
      {/* LEFT PANEL */}
      <div className="left-panel">
        <h1>🎤 Live Voice to Text</h1>

        <MicButton
          listening={listening}
          startListening={startListening}
          stopListening={stopListening}
        />

        <WaveAnimation listening={listening} />

        <LiveTranscript text={text} />

        <Controls text={text} clearText={clearText} />
      </div>

      {/* RIGHT PANEL */}
      <div className="right-panel">
        <h2>📄 Full Transcript</h2>
        <div className="transcript-box" ref={transcriptRef}>
          {text || "Start speaking..."}
        </div>
      </div>
    </div>
  );
};

export default Home;
