function SubHeading({ text, color, size, fontName }) {
  return (
    <h3
      className={`text-sm leading-tight ${fontName} ${size} whitespace-normal break-words [overflow-wrap:anywhere] max-w-full`}
      style={{ color: color }}
    >
      {text}
    </h3>
  );
}
export default SubHeading;
