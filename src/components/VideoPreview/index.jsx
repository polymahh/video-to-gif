import { useEffect, useState } from "react";

const VideoPreview = ({ videoId, start, duration }) => {
  const [vidId, setVidId] = useState(videoId);
  const [isMounted, setIsMounted] = useState(false);
  const [player, setPlayer] = useState(null);
  // const canvasRef = useRef(null);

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
    console.log(document.querySelector("#player-preview video"));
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
      videoId: vidId,
    });

    setPlayer(newPlayer);
  };
  // const recordedChunks = [];
  const record = () => {
    const options = { mimeType: "video/webm; codecs=vp9" };
    const playbackElement = document.querySelector("#player-preview video");
    const captureStream = playbackElement.captureStream(24);
    const mediaRecorder = new MediaRecorder(captureStream, options);
    // mediaRecorder.ondataavailable = handleDataAvailable;
    mediaRecorder.start();
  };

  // function handleDataAvailable(event) {
  //   console.log("data-available");
  //   if (event.data.size > 0) {
  //     recordedChunks.push(event.data);
  //     console.log(recordedChunks);
  //     download();
  //   } else {
  //     // …
  //   }
  // }

  // function download() {
  //   const blob = new Blob(recordedChunks, {
  //     type: "video/webm",
  //   });
  //   const url = URL.createObjectURL(blob);
  //   const a = document.createElement("a");
  //   document.body.appendChild(a);
  //   a.style = "display: none";
  //   a.href = url;
  //   a.download = "test.webm";
  //   a.click();
  //   window.URL.revokeObjectURL(url);
  // }

  useEffect(() => {
    console.log(vidId);
    if (isMounted && vidId) {
      videoPreview();
    }
  }, [isMounted, vidId]);

  return (
    <div id="wrapper" className="relative">
      <div>
        <button onClick={handlePreview}>Preview</button>
      </div>
      <div className="h-10 bg-white w-full pb-10"></div>

      <div id="player-preview"></div>

      <div>{isMounted && <button onClick={record}>record</button>}</div>
    </div>
  );
};

export default VideoPreview;
