import { FacebookIcon, GlobeIcon, InstagramIcon, TwitterIcon } from './Icons'

const footerColumns = [
  {
    title: 'GIỚI THIỆU',
    links: ['Phương thức hoạt động của Airbnb', 'Trang tin tức', 'Nhà đầu tư', 'Airbnb Plus', 'Airbnb Luxe', 'HotelTonight', 'Airbnb for Work', 'Nhờ có Host, mọi điều đều có thể', 'Cơ hội nghề nghiệp', 'Thư của nhà sáng lập'],
  },
  {
    title: 'CỘNG ĐỒNG',
    links: ['Sự đa dạng và Cảm giác thân thuộc', 'Tiện nghi phù hợp cho người khuyết tật', 'Đối tác liên kết Airbnb', 'Chỗ ở cho tuyến đầu', 'Lượt giới thiệu của khách', 'Airbnb.org'],
  },
  {
    title: 'ĐÓN TIẾP KHÁCH',
    links: ['Cho thuê nhà', 'Tổ chức Trải nghiệm trực tuyến', 'Tổ chức trải nghiệm', 'Đón tiếp khách có trách nhiệm', 'Trung tâm tài nguyên', 'Trung tâm cộng đồng'],
  },
  {
    title: 'HỖ TRỢ',
    links: ['Biện pháp ứng phó với đại dịch COVID-19 của chúng tôi', 'Trung tâm trợ giúp', 'Các tùy chọn hủy', 'Hỗ trợ khu dân cư', 'Tin cậy và an toàn'],
  },
]

const legalLinks = ['Quyền riêng tư', 'Điều khoản', 'Sơ đồ trang web']
const socialLinks = [
  { label: 'Facebook', Icon: FacebookIcon },
  { label: 'Twitter', Icon: TwitterIcon },
  { label: 'Instagram', Icon: InstagramIcon },
]

const currentYear = new Date().getFullYear()
const linkClass = 'text-sm transition hover:underline'

const Footer = () => (
  <footer className="mt-16 border-t border-line bg-soft">
    <div className="container-page grid grid-cols-1 gap-8 py-10 sm:grid-cols-2 lg:grid-cols-4">
      {footerColumns.map((column) => (
        <div key={column.title}>
          <h3 className="mb-3 text-sm font-bold">{column.title}</h3>
          <ul className="space-y-3">
            {column.links.map((link) => (
              <li key={link}>
                <a href="#" className={`${linkClass} text-ink`}>{link}</a>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
    <div className="container-page">
      <div className="flex flex-col gap-4 border-t border-line py-6 text-sm text-muted lg:flex-row lg:items-center lg:justify-between">
        <p className="flex flex-wrap items-center gap-x-2">
          <span>© {currentYear} Airbnb, Inc. All rights reserved</span>
          {legalLinks.map((link) => (
            <span key={link} className="flex items-center gap-2">
              <span aria-hidden="true">·</span>
              <a href="#" className={linkClass}>{link}</a>
            </span>
          ))}
        </p>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-ink">
          <button type="button" className="flex items-center gap-2 text-sm font-medium underline">
            <GlobeIcon />
            Tiếng Việt (VN)
          </button>
          <button type="button" className="text-sm font-medium underline">$ USD</button>
          <div className="flex items-center gap-2">
            {socialLinks.map(({ label, Icon }) => (
              <a key={label} href="#" aria-label={label} className="flex h-10 w-10 items-center justify-center rounded-full transition hover:bg-line/50">
                <Icon width={20} height={20} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  </footer>
)

export default Footer
