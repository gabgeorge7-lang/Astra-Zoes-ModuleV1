export default function LineReveal({ lines }: { lines: readonly string[] }) {
  return (
    <div className="line-reveal">
      {lines.map((line, index) => (
        <span className="line-reveal__row" key={`${line}-${index}`}>
          <span className="line-reveal__inner" data-reveal-line>
            {line}
          </span>
        </span>
      ))}
    </div>
  );
}