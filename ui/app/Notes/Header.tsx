import { MdPlayCircle } from "react-icons/md";
export default function Header() {
  return (
      <div className="px-6 flex items-center  gap-2 md:gap-4">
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

  );
}
