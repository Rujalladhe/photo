// Splits text into per-word spans wrapped in overflow masks so each word
// can be animated independently (slide-up reveal).
export default function Words({ text }) {
  return text.split(' ').map((word, i) => (
    <span className="mask" key={i}>
      <span className="word">{word}{' '}</span>
    </span>
  ))
}
