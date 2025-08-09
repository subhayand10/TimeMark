import { createPortal } from "react-dom";

export default function NotesModal({ onClose }) {
  return createPortal(
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70">
      <div className="bg-gray-900 w-[80%] h-[80%] p-8 rounded-3xl shadow-2xl flex flex-col gap-6 relative animate-fadeIn">
        <button
          className="absolute top-4 right-6 text-gray-500 hover:text-accent transition-colors"
          onClick={onClose}
          aria-label="Close Modal"
        >
          ×
        </button>
        <h2 className="text-2xl font-semibold mb-2 text-gray-800 dark:text-white">
          Video Title
        </h2>
        <input
          className="bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-xl px-5 py-4 focus:outline-accent focus:border-accent transition w-full mb-3"
          placeholder="Subject"
          type="text"
        />
        <textarea
          className="h-[70%] p-3 resize-y border border-gray-300 rounded-lg 
             text-left align-top font-sans text-base leading-relaxed"
          placeholder="Type here..."
        ></textarea>
        <div className="flex justify-end gap-3 mt-6">
          <button
            className="rounded-xl px-6 py-3 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-200 hover:bg-gray-300 dark:hover:bg-gray-600 transition"
            onClick={onClose}
          >
            Close
          </button>
          <button className="rounded-xl px-6 py-3 bg-accent text-white font-semibold shadow-md hover:bg-accent-dark transition">
            Save
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
}
