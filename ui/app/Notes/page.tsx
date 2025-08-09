"use client"
import { useState } from "react";
import Header from "./Header"
import TimedStampedNotes from "./TimedStampedNotes"
import VideoPlayer from "./VideoPlayer";
import { FaArrowLeftLong } from "react-icons/fa6";
import NotesModal from "./NotesModal";


export default function Notes() {
const [isMaximized, setIsMaximized] = useState(false);
const [isModalOpen,setIsModalOpen]=useState(false)
const [noteTimeStamp, setIsNoteTimeStamp] = useState("00:00:00");
  return (
    <>
      <div className="h-screen  py-2 px-2 border-2 border-red-700 flex flex-col  gap-2 md:gap-4">
        {isModalOpen && <NotesModal />}
        <Header />
        <div className=" flex flex-grow flex-col md:flex-row gap-2 md:gap-4 border-9">
          {/* add gap for spacing between columns */}
          {/* Video section */}
          <div className="md:w-[60%] px-6 flex flex-col gap-4 border border-blue-800 rounded p-2">
            {/* Replace with your video player */}
            <div
              className={` ${
                isMaximized ? "opacity-20" : ""
              } flex items-center`}
            >
              <FaArrowLeftLong className="text-text-secondary/70" />
              <p className="font-family-sans px-2 text-lg sm:text-xl md:text-2xl text-text-secondary">
                Back
              </p>
            </div>
            <VideoPlayer
              isMaximized={isMaximized}
              setIsMaximized={setIsMaximized}
              setNoteTimeStamp={setIsNoteTimeStamp}
            />
            <div
              className={`text-text-primary text-shadow-bright ${
                isMaximized ? "opacity-15" : ""
              }  font-bold text-2xl sm:text-3xl md:text-4xl`}
            >
              Video Title
            </div>
          </div>
          {/* Timestamps notes */}
          <div
            className={`md:w-[40%] border ${
              isMaximized ? "opacity-15" : ""
            } border-gray-200 rounded p-2 flex-grow`}
          >
            <TimedStampedNotes noteTimeStamp={noteTimeStamp} />
          </div>
        </div>
      </div>
    </>
  );
}
