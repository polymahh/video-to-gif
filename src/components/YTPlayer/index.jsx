import React, { useEffect } from "react";

const YTPlayer = ({ videoId, isready }) => {
  useEffect(() => {
    // This function creates an <iframe> (and YouTube player) after the API code downloads.
    // Initialize the player once the script is loaded
    function onYouTubeIframeAPIReady() {
      new window.YT.Player("player", {
        height: "440",
        width: "560",
        videoId: videoId,
      });
    }
    window.onYouTubeIframeAPIReady = onYouTubeIframeAPIReady;
  }, [isready]);

  return <div id="player">Your browser does not support the video tag.</div>;
};

export default YTPlayer;
