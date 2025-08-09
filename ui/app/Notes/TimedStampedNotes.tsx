
interface TimedStampProps {
  noteTimeStamp:string
}
export default function TimedStampedNotes({
 noteTimeStamp
}: TimedStampProps) {
  return (
    <div className="h-full flex flex-col  gap-4 px-4 py-6 bg-surface rounded-2xl shadow-glow font-family-sans">
      {/* Section Heading */}
      <p className="text-text-primary text-shadow-bright font-heading font-bold text-2xl sm:text-3xl md:text-4xl  mb-2">
        Timestamped Notes
      </p>
      {/* Tabs */}
      <div className="flex gap-4 text-lg sm:text-xl md:text-2xl">
        <button className="text-accent font-semibold px-3 py-1 rounded-xl bg-accent-soft/20 shadow-none">
          My Notes
        </button>
        <button className="text-text-secondary hover:text-accent px-3 py-1 rounded-xl transition-colors">
          All Notes
        </button>
      </div>
      {/* Notes List */}
      <div className="flex flex-col gap-4 flex-grow w-full overflow-y-auto mt-2">
        {[
          { time: "00:34", label: "Introduction" },
          { time: "02:12", label: "JSX syntax overview" },
          { time: "04:05", label: "Component structure" },
          { time: "05:22", label: "Props and state" },
        ].map((note) => (
          <div
            key={note.time + note.label}
            className="flex items-center gap-4 px-4 py-2 bg-background rounded-xl shadow-md border border-border w-full"
          >
            <span className="text-accent font-family-mono text-lg">
              {note.time}
            </span>
            <span className="text-text-primary font-medium">{note.label}</span>
          </div>
        ))}
      </div>
      {/* Add Note Button */}
      <button className="flex items-center mt-4 gap-3 px-4 py-3 w-full bg-background text-text-secondary border border-dashed border-accent-soft rounded-xl shadow-md hover:bg-surface/80 transition-all font-semibold text-lg">
        <span className="text-accent text-2xl font-bold leading-none">+</span>
        <span>Add note {noteTimeStamp}</span>
      </button>
    </div>
  );
}
