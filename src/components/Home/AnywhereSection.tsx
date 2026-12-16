import { unsplashUrl } from '../../utils/image'

const ANYWHERE_ITEMS = [
  { title: 'Toàn bộ nhà', image: unsplashUrl('photo-1564013799919-ab600027ffc6', 600) },
  { title: 'Chỗ ở độc đáo', image: unsplashUrl('photo-1518780664697-55e3ad937233', 600) },
  { title: 'Trang trại và thiên nhiên', image: unsplashUrl('photo-1500382017468-9049fed747ef', 600) },
  { title: 'Cho phép mang theo thú cưng', image: unsplashUrl('photo-1534361960057-19889db9621e', 600) },
]

const AnywhereSection = () => (
  <section className="container-page py-12">
    <h2 className="mb-6 text-2xl font-semibold md:text-3xl">Ở bất cứ đâu</h2>
    <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
      {ANYWHERE_ITEMS.map((item) => (
        <article key={item.title}>
          <img src={item.image} alt={item.title} loading="lazy" className="aspect-square w-full rounded-2xl object-cover" />
          <h3 className="mt-3 font-semibold">{item.title}</h3>
        </article>
      ))}
    </div>
  </section>
)

export default AnywhereSection
