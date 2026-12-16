import { Link } from 'react-router-dom'

const NotFound = () => (
  <div className="container-page flex min-h-[60dvh] flex-col items-center justify-center py-16 text-center animate-fade-in">
    <p className="text-8xl font-extrabold text-primary sm:text-9xl">404</p>
    <h1 className="mt-4 text-2xl font-bold">Không tìm thấy trang</h1>
    <p className="mt-2 max-w-md text-muted">Trang bạn tìm không tồn tại hoặc đã được di chuyển. Hãy quay lại trang chủ để tiếp tục khám phá.</p>
    <Link to="/" className="btn-primary mt-8">Về trang chủ</Link>
  </div>
)

export default NotFound
