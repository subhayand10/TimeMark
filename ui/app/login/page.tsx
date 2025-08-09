"use client";
import { handleSignIn } from "@/lib/auth";
import { FaGoogle } from "react-icons/fa";
import { MdPlayCircle } from "react-icons/md";
export default function LoginPage() {
  return (
    <div className="h-screen  gap-2 md:gap-4  flex flex-col items-center justify-center">
      <div className="flex items-center gap-2 md:gap-4">
        <MdPlayCircle
          className="
      text-accent
      text-2xl           // mobile
      sm:text-3xl        // small screens
      md:text-4xl        // medium
      lg:text-5xl        // large screens
    "
        />
        <p
          className="text-text-primary font-bold 
         text-xl sm:text-2xl md:text-3xl lg:text-4xl"
        >
          TimeMark
        </p>
      </div>

      <p
        className="text-text-secondary 
                text-base sm:text-lg md:text-xl lg:text-2xl"
      >
        Sign in to your account
      </p>
      <form className="flex flex-col gap-2 sm:gap-2 md:gap-4 ">
        <input
          className="text-text-primary placeholder-text-secondary block w-full mb-2 p-2 border rounded border-text-secondary
                 text-base sm:text-lg md:text-xl"
          placeholder="Email"
        />
        <button
          className="w-full bg-accent text-surface py-2 rounded
                       text-base sm:text-lg md:text-xl"
        >
          Sign In
        </button>
        <button
        onClick={handleSignIn}
          className="flex justify-center items-center gap-2 w-full bg-text-primary text-background border-2 border-gray-200 py-2 rounded shadow-sm
             text-base sm:text-lg md:text-xl hover:bg-gray-50 transition"
        >
          <FaGoogle className="text-xl" />
          Sign in with Google
        </button>
      </form>
    </div>
  );
}
