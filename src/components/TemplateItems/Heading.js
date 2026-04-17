function Heading({ text, color, size, fontName }) {
  return (
    <h4
      className={`text-xl font-medium ${fontName} ${size} whitespace-normal break-words [overflow-wrap:anywhere] max-w-full`}
      style={{ color: color }}
    >
      {text}
    </h4>
  );
}
export default Heading;
