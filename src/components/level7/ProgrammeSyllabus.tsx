import { programmeBlocks } from "@/data/programme";

export function ProgrammeSyllabus() {
  return <ol className="mt-12 space-y-12">
    {programmeBlocks.map(block => <li key={block.n} className="min-w-0">
      <div className="grid grid-cols-[auto_minmax(0,1fr)] items-baseline gap-4">
        <span className="eyebrow text-course-highlight">{block.n}</span>
        <h3 className="text-2xl font-semibold md:text-3xl">{block.name}</h3>
      </div>
      <ol className="mt-6 grid gap-8 md:grid-cols-2">
        {block.days.map(day => <li key={day.day} className="min-w-0 border-t border-border pt-6">
          <p className="eyebrow text-course-highlight">Day {day.day}</p>
          <h4 className="mt-3 text-xl font-semibold">{day.title}</h4>
          <p className="mt-3 text-muted-foreground">{day.detail}</p>
        </li>)}
      </ol>
    </li>)}
  </ol>;
}
