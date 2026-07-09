import React, { useRef, useState } from "react";
import "./intro.css";
import { BsFillPlayFill, BsPauseFill } from "react-icons/bs";
import { images, meal } from "../../constants";

const Intro = () => {
  const vidRef = useRef();
  const [playVideo, setPlayVideo] = useState(false);
  const handleVideo = () => {
    setPlayVideo((prevPlayVideo) => !prevPlayVideo);
    if (playVideo) vidRef.current.pause();
    else vidRef.current.play();
  };
  return (
    <div className="g__video">
      <video
        src={meal}
        type="video/mp4"
        loop
        controls={false}
        muted
        preload="none"
        poster={images.gallery01}
        ref={vidRef}
      />
      <div className="g__video-overlay flex__center">
        <div
          className="g__video-overlay_circle flex__center"
          onClick={handleVideo}
        >
          {playVideo ? (
            <BsPauseFill color="#fff" fontSize={30} />
          ) : (
            <BsFillPlayFill color="#fff" fontSize={30} />
          )}
        </div>
      </div>
    </div>
  );
};

export default Intro;
