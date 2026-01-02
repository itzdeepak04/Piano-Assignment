// import { useTimeline } from "../context/TimeLineContext";
// import { audioCtx } from "../audio/piano";

// export default function Controls() {
//   const { setPlaying, setCurrentTime } = useTimeline();

//   function handlePlay() {
//     // Browser audio unlock
//     if (audioCtx.state === "suspended") {
//       audioCtx.resume();
//     }

//     setCurrentTime(0);
//     setPlaying(true);
//   }

//   return (
//     <button className="btn btn-success mb-3" onClick={handlePlay}>
//       ▶ Play
//     </button>
//   );
// }


import { useTimeline } from "../context/TimeLineContext";
import { audioCtx } from "../audio/piano";

export default function Controls() {
  const { setPlaying, setCurrentTime } = useTimeline();

  function handlePlay() {
    // 🔊 Browser audio unlock (MANDATORY)
    if (audioCtx.state === "suspended") {
      audioCtx.resume();
    }

    // 🔁 Reset first so Play can be pressed multiple times
    setPlaying(false);
    setCurrentTime(0);

    // 🔥 Start fresh playback
    setTimeout(() => {
      setPlaying(true);
    }, 0);
  }

  return (
    <button className="btn btn-success border border-black" onClick={handlePlay}>
      ▶️
    </button>
  );
}
