function MainHeading({ text, color, size, fontName }) {
  return (
    <h3
      className={`text-3xl font-[900] ${fontName} ${size} whitespace-normal break-words [overflow-wrap:anywhere] max-w-full`}
      style={{ color: color }}
    >
      {text}
    </h3>
  );
}
export default MainHeading;
