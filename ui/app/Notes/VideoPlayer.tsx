"use client";
import { CSSProperties, useEffect, useRef, useState } from "react";
import { FaPlay, FaPause, FaForward } from "react-icons/fa";
import { TbMaximize } from "react-icons/tb";
import { BiSolidCircle } from "react-icons/bi";

interface VideoPlayerProps {
  isMaximized: boolean;
  setNoteTimeStamp: React.Dispatch<React.SetStateAction<string>>;
  setIsMaximized: React.Dispatch<React.SetStateAction<boolean>>;
}

export default function VideoPlayer({
  isMaximized,
  setNoteTimeStamp,
  setIsMaximized,
}: VideoPlayerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);
  const [videoWidth, setVideoWidth] = useState<number>(0);
  const [videoHeight, setVideoHeight] = useState<number>(0);
  const [originalWidth, setOriginalWidth] = useState<number>(0);
  const [originalHeight, setOriginalHeight] = useState<number>(0);
  const [percentProgress, setPercentProgress] = useState(0);
  const [playing, setPlaying] = useState(false);

  const onTimeUpdate = () => {
    const video = videoRef.current;
    if (video && video.duration > 0) {
      setPercentProgress((video.currentTime / video.duration) * 100);
      console.log("time updated with click")
    }
  };

  const toggleMaximize = () => {
    console.log("dsdsa");
    setIsMaximized(!isMaximized);
  };

  const calculatedTimeString = (time: number) => {
    const hrs = Math.floor(time / 3600);
    const mins = Math.floor((time % 3600) / 60);
    const secs = Math.floor(time % 60);

    // Format with leading zeros (padStart)
    const hh = hrs.toString().padStart(2, "0");
    const mm = mins.toString().padStart(2, "0");
    const ss = secs.toString().padStart(2, "0");

    return `${hh}:${mm}:${ss}`;
  };


  const togglePlay = () => {
    if (videoRef.current) {
      const video = videoRef.current;

      if (video.paused) {
        video.play();
        setPlaying(true);
        setPercentProgress((video.currentTime / video.duration) * 100);
      } else {
        video.pause();
        setNoteTimeStamp(calculatedTimeString(video.currentTime));
        setPlaying(false);
      }
    }
  };

  const fastForward = () => {
    if (videoRef.current) videoRef.current.currentTime += 10; // Advances 10 seconds
  };

 

  const changeCurrentTime = (event: React.MouseEvent<HTMLDivElement>) => {
    const w =
      event.clientX -
      (progressBarRef.current?.getBoundingClientRect().left || 0);
    if (progressBarRef.current) {
      const newPercent =
        (w / progressBarRef.current?.getBoundingClientRect().width) * 100;
      console.log(newPercent);
      setPercentProgress(newPercent);
      if (videoRef.current)
      {
        videoRef.current.currentTime =
        (newPercent / 100) * videoRef.current.duration;
        setNoteTimeStamp(calculatedTimeString(videoRef.current.currentTime));

      }
    }
  };

  useEffect(() => {
    function updateDimensions() {
      if (containerRef.current) {
        if (isMaximized) {
          // Calculate maximized dimensions
          const rect = containerRef.current.getBoundingClientRect();
          const leftOffset = rect.left;
          const topOffset = rect.top;
          const newWidth = window.innerWidth - 2 * leftOffset;
          const newHeight = window.innerHeight - 2 * topOffset;
          // const newHeight = (newWidth*9)/16;

          setVideoWidth(newWidth);
          setVideoHeight(newHeight);
        } else {
          // When minimizing, calculate the natural container dimensions
          // Get the parent container to calculate natural size
          const parentElement = containerRef.current.parentElement;
          if (parentElement) {
            const parentRect = parentElement.getBoundingClientRect();
            // Assume the video takes up the full width of its parent minus padding
            console.log(parentRect.width);
            const naturalWidth = parentRect.width - 48;
            const naturalHeight = (naturalWidth * 9) / 16;

            setOriginalWidth(naturalWidth);
            setOriginalHeight(naturalHeight);
          }
        }
      }
    }

    // Small delay to ensure state change is processed
    const timeoutId = setTimeout(() => {
      updateDimensions();
    }, 50);

    window.addEventListener("resize", updateDimensions);
    return () => {
      clearTimeout(timeoutId);
      window.removeEventListener("resize", updateDimensions);
    };
  }, [isMaximized]);

  const getContainerStyle = (): CSSProperties => {
    const baseStyles: CSSProperties = {
      position: "relative",
      borderWidth: "1px",
      borderStyle: "solid",
      borderRadius: isMaximized ? "0.5rem" : "1rem",
      overflow: "hidden",
      zIndex: 40,
      transition: "all 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94)",
    };

    if (isMaximized) {
      return {
        ...baseStyles,
        width: `${videoWidth}px`,
        height: `${videoHeight}px`,
        aspectRatio: "unset",
      };
    }
    return {
      ...baseStyles,
      width: `${originalWidth}px`,
      height: `${originalHeight}px`,
      aspectRatio: "unset",
    };
  };

  return (
    <div
      ref={containerRef}
      className="relative border rounded-2xl overflow-hidden bg-surface"
      style={getContainerStyle()}
    >
      <video
        ref={videoRef}
        className="h-full w-full object-contain md:object-cover"
        poster="/thumbnail.jpg"
        src="/sample.mp4"
        onPause={() => setPlaying(false)}
        onPlay={() => setPlaying(true)}
        onTimeUpdate={onTimeUpdate}
      />
      {/* Custom Controls Overlay */}
      <div className="py-2 absolute w-full border bottom-2 mx-auto flex justify-start items-center gap-4">
        <button
          onClick={togglePlay}
          className=""
          aria-label={playing ? "Pause" : "Play"}
        >
          {playing ? (
            <FaPause className="text-text-secondary text-2xl" />
          ) : (
            <FaPlay className="text-text-secondary text-2xl" />
          )}
        </button>
        <button onClick={fastForward} className="" aria-label="Fast Forward">
          <FaForward className="text-text-secondary text-2xl" />
        </button>
        {/* progress bar */}
        <div
          ref={progressBarRef}
          onClick={changeCurrentTime}
          className="relative h-2 border-1 w-full flex-grow text-text-secondary/55 rounded-full"
        >
          {/* Progress bar fill */}
          <div
            className="h-full bg-accent border-1 rounded-full"
            style={{ width: `${percentProgress}%` }}
          ></div>

          {/* Circle positioned over the bar container */}
          <div
            className="absolute top-1/2 -translate-y-1/2"
            style={{
              left: `calc(${percentProgress}% - 10px)`, // Adjust for half icon width to center
              transition: "left 0.2s",
              pointerEvents: "none",
              overflow: "visible", // ensure circle is visible outside inner div
            }}
          >
            <BiSolidCircle className="text-accent text-xl drop-shadow" />
          </div>
        </div>

        {/* maximise/minimise button */}
        <TbMaximize
          onClick={toggleMaximize}
          className="text-text-secondary text-2xl"
        />
      </div>
    </div>
  );
}
