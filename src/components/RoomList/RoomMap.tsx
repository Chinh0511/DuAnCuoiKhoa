const RoomMap = ({ query }: { query: string }) => (
  <>
    <a
      href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`}
      target="_blank"
      rel="noopener noreferrer"
      className="btn-outline w-fit lg:hidden"
    >
      Xem bản đồ
    </a>
    <aside className="sticky top-24 hidden h-[calc(100vh-7rem)] overflow-hidden rounded-2xl lg:block">
      <iframe
        title="Bản đồ khu vực"
        src={`https://maps.google.com/maps?q=${encodeURIComponent(query)}&z=13&output=embed`}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="h-full w-full border-0"
      />
    </aside>
  </>
)

export default RoomMap
