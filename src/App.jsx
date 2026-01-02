import { useEffect, useRef } from "react";
import { TimelineProvider, useTimeline } from "./context/TimeLineContext.jsx";
import PianoChart from "./components/PianoChart.jsx";
import Controls from "./components/Controls.jsx";
import { playNote } from "./audio/piano.js";

// 🎹 Notes (audio source of truth)
const notes = [
  { name: "D", time: 1, freq: 261.6 },
  { name: "E", time: 2, freq: 293.7 },
  { name: "F", time: 3, freq: 329.6 },
  { name: "G", time: 4, freq: 392.0 },
  { name: "H", time: 5, freq: 440.0 },
];

function Runner() {
  const { currentTime, setCurrentTime, playing, setPlaying } = useTimeline();
  const playedRef = useRef({});

  // 🔊 AUDIO TRIGGER (sync sound with playhead)
  useEffect(() => {
    notes.forEach(note => {
      if (Math.abs(currentTime - note.time) < 0.05 && !playedRef.current[note.name]) 
        {
        playNote(note.freq);
        playedRef.current[note.name] = true;
      }
    });

    // reset played notes when timeline resets
    if (currentTime === 0) {
      playedRef.current = {};
    }
  }, [currentTime]);

  // ⏱ TIMELINE LOOP (0 → 6 sec)
  useEffect(() => {
    if (!playing) return;

    const start = performance.now();

    function loop(now) {
      const t = (now - start) / 1000;

      if (t <= 6) {
        setCurrentTime(t);
        requestAnimationFrame(loop);
      } else {
        setPlaying(false); // ✅ STOP automatically
      }
    }

    requestAnimationFrame(loop);
  }, [playing, setCurrentTime, setPlaying]);

  return <PianoChart />;
}

export default function App() {
  return (
    <TimelineProvider>
      <div className="container mt-3">
        <h3 style={{ textAlign: 'center', marginBottom: '50px' }}>🎹 Piano Timeline</h3>
        <Runner/>
        <Controls/>
      </div>
    </TimelineProvider>
  );
}
