export default function Marquee() {
  const text = 'Weddings — Films — Editorials — Elopements — Heirloom Albums — Destination Coverage — '
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee__track">
        <span>{text}</span>
        <span>{text}</span>
      </div>
    </div>
  )
}
