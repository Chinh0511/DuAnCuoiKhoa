const Spinner = ({ className = 'py-16' }: { className?: string }) => (
  <div className={`flex justify-center ${className}`} role="status" aria-label="Đang tải">
    <span className="h-8 w-8 animate-spin rounded-full border-4 border-line border-t-primary" />
  </div>
)

export default Spinner
