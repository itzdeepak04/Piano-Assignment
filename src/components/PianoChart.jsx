import {
  Chart as ChartJS,
  LinearScale,
} from "chart.js";
import annotationPlugin from "chartjs-plugin-annotation";
import { Scatter } from "react-chartjs-2";
import { useTimeline } from "../context/TimeLineContext";

ChartJS.register(LinearScale, annotationPlugin);

// 🎹 Notes definition (local to chart)
const notes = [
  { name: "D", time: 1, freq: 261.6, y: 5 },
  { name: "E", time: 2, freq: 293.7, y: 4 },
  { name: "F", time: 3, freq: 329.6, y: 3 },
  { name: "G", time: 4, freq: 392.0, y: 2 },
  { name: "H", time: 5, freq: 440.0, y: 1 },
];

export default function PianoChart() {
  const { currentTime } = useTimeline();

  const annotations = {};

  // Note blocks
  notes.forEach(note => {
    annotations[note.name] = {
      type: "box",
      xMin: note.time - 0.4,
      xMax: note.time + 0.4,
      yMin: note.y - 0.35,
      yMax: note.y + 0.35,
      backgroundColor: "#0d6efd",
      borderRadius: 6,
      label: {
        display: true,
        content: note.name,
        color: "white",
        font: { size: 16, weight: "bold" },
      },
    };
  });

  // ▶ Playhead
  annotations.playhead = {
    type: "line",
    xMin: currentTime,
    xMax: currentTime,
    borderColor: "red",
    borderWidth: 3,
  };

  const options = {
    responsive: true,
    animation: false,
    maintainAspectRatio: false,
    scales: {
      x: {
        min: 0,
        max: 6,
        ticks: {
          stepSize: 1,
          callback: v => `${v}s`,
        },
        title: { display: true, text: "Time (seconds)" },
      },
      y: {
        min: 0,
        max: 6,
        reverse:true,
        ticks: {
          stepSize: 1,
          callback: v =>
            ({ 1: "H", 2: "G", 3: "F", 4: "E", 5: "D" }[v] || ""),
        },
        title: { display: true, text: "Notes" },
      },
    },
    plugins: {
      legend: { display: false },
      tooltip: { enabled: false },
      annotation: { annotations },
    },
  };

  return (
    <div className="chart-container">
      <Scatter data={{ datasets: [] }} options={options} />
    </div>
  );
}
