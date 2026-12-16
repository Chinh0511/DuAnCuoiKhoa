interface ErrorStateProps {
  message: string
  onRetry: () => void
}

const ErrorState = ({ message, onRetry }: ErrorStateProps) => (
  <div className="rounded-xl border border-line px-6 py-10 text-center" role="alert">
    <p className="text-muted">{message}</p>
    <button type="button" className="btn-outline mt-4" onClick={onRetry}>Thử lại</button>
  </div>
)

export default ErrorState
