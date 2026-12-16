interface EmptyStateProps {
  title: string
  description?: string
}

const EmptyState = ({ title, description }: EmptyStateProps) => (
  <div className="animate-fade-in rounded-xl border border-dashed border-line px-6 py-12 text-center">
    <p className="text-lg font-semibold">{title}</p>
    {description && <p className="mt-1 text-muted">{description}</p>}
  </div>
)

export default EmptyState
