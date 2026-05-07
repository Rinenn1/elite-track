export default function BioSection({ bio }: { bio: string }) {
  return (
    <div className="rounded-lg border border-border bg-bg-surface overflow-hidden">
      <div className="px-4 py-3 border-b border-border bg-bg-elevated">
        <h2 className="text-sm font-semibold text-text-primary">Biography</h2>
      </div>
      <div className="px-4 py-4">
        <p className="text-sm text-text-secondary leading-relaxed">{bio}</p>
      </div>
    </div>
  )
}
