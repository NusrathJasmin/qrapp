function Heading({ text, color, size, fontName }) {
  return (
    <h4
      className={`text-xl font-medium ${fontName} ${size}`}
      style={{ color: color }}
    >
      {text}
    </h4>
  );
}
export default Heading;
