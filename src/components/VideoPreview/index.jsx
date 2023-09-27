import { useEffect, useState } from "react";

const VideoPreview = ({ videoId, start, duration }) => {
  const [vidId, setVidId] = useState(videoId);
  const [isMounted, setIsMounted] = useState(false);
  const [player, setPlayer] = useState(null);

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
      playerVars: {
        start: parseInt(start), // Start the video at 1 minute and 30 seconds (90 seconds)
        end: parseInt(start) + parseInt(duration), // End the video at 2 minutes and 30 seconds (150 seconds)
      },
      videoId: vidId,
    });
    setPlayer(newPlayer);
  };

  useEffect(() => {
    console.log(vidId);
    if (isMounted && vidId) {
      videoPreview();
    }
  }, [isMounted, vidId]);

  return (
    <>
      <div>
        <button onClick={handlePreview}>Preview</button>
      </div>
      <div id="player-preview"></div>
    </>
  );
};

export default VideoPreview;
