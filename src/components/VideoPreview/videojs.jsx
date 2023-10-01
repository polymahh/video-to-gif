import React, { useEffect, useState } from "react";
const VideoJs = ({ videoId, start, duration }) => {
  const [isMounted, setIsMounted] = useState(false);
  const videoRef = React.useRef(null);
  const canvas = React.useRef(null);
  const [player, setPlayer] = useState(null);
  const [vidId, setVidId] = useState(videoId);
  const resetVideo = () => {
    setVidId("");
    player.destroy();
    setTimeout(() => {
      setVidId(videoId);
    }, 0);
  };
  const handlePreview = () => {
    if (!isMounted) {
      setIsMounted(true);
    } else resetVideo();
  };
  const videoPreview = () => {
    const newPlayer = new window.YT.Player("player-preview", {
      height: "440",
      width: "560",
      suggestedQuality: "medium",
      fs: false,
      playerVars: {
        autoplay: 1,
        controls: 0,
        mute: 1, // Set to 1 to mute the video
        loop: 1, // Set to 1 to enable video looping
        fs: 0,
        rel: 0,
        iv_load_policy: 0,
        showinfo: 0,
        modestbranding: 1,
        start: parseInt(start), // Start the video at 1 minute and 30 seconds (90 seconds)
        end: parseInt(start) + parseInt(duration), // End the video at 2 minutes and 30 seconds (150 seconds)
      },
      videoId: videoId,
    });

    setPlayer(newPlayer);
  };

  const updateCanvas = () => {
    if (isMounted) {
      let frame = document.querySelector("iframe#player-preview");
      console.log("🚀 ~ file: videojs.jsx:48 ~ updateCanvas ~ frame:", frame);
      frame.addEventListener("load", () => {
        let video = frame.contentWindow.document;
        console.log("🚀 ~ file: videojs.jsx:48 ~ updateCanvas ~ video:", video);
        let context = canvas.current.getContext("2d");
        context.drawImage(
          player,
          0,
          0,
          canvas.current.width,
          canvas.current.height
        );
      });
    }
  };

  useEffect(() => {
    console.log(vidId);
    if (isMounted && vidId) {
      videoPreview();
      updateCanvas();
    }
  }, [isMounted, vidId]);
  return (
    <>
      <div>
        <button onClick={handlePreview}>Preview</button>
      </div>
      <div data-vjs-player>
        <div ref={videoRef} />
      </div>
      <div id="player-preview"></div>
      <button onClick={resetVideo}>test</button>
      <canvas ref={canvas}></canvas>
    </>
  );
};

export default VideoJs;
