function SubHeading({ text, color, size, fontName }) {
  return (
    <h3
      className={`text-sm leading-tight ${fontName} ${size} `}
      style={{ color: color }}
    >
      {text}
    </h3>
  );
}
export default SubHeading;
