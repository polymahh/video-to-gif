"use Client";

import React, { useEffect, useState } from "react";
// import VideoPlayer from "./components/VideoPlayer";
import Controls from "./components/Controls";
import YTPlayer from "./components/YTPlayer";
// import VideoPreview from "./components/VideoPreview";
// import VideoJs from "./components/VideoPreview/videojs";

function App() {
  const [isready, setIsready] = useState(false);
  const [start, setStart] = useState(0);
  const [duration, setDuration] = useState(0);
  console.log("🚀 ~ file: App.jsx:12 ~ App ~ start:", start, duration);

  // const [width, setWidth] = useState(500);
  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://www.youtube.com/iframe_api";
    document.head.appendChild(script);

    script.onload = () => {
      // Initialize the player once the script is loaded
      setIsready(true);
    };
  }, []);

  return (
    <div className=" ">
      <div className="w-[580px] m-auto">
        <input placeholder="Video URL e.g. https://www.youtube.com/watch?v=MtN1YnoL46Q" />
        <button>Convert</button>
        <YTPlayer videoId={"QkWOaqGn9Vg"} isready={isready} />
        <Controls setStart={setStart} setDuration={setDuration} />
      </div>
    </div>
  );
}

export default App;
