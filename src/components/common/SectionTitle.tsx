export function SectionTitle({ title, note }: { title: string; note?: string }) {
  return (
    <div className="border-l-4 border-primary-500 pl-4">
      <h2 className="text-section text-black dark:text-ink">{title}</h2>
      {note && <p className="mt-1 text-sm text-muted">{note}</p>}
    </div>
  )
}
