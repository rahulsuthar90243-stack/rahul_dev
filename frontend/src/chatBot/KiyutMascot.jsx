export default function KiyutMascot({ size = "small", waving = false }) {
  return (
    <svg
      className={`kiyut-mascot kiyut-mascot--${size}${waving ? " kiyut-mascot--waving" : ""}`}
      viewBox="0 0 64 64"
      role="img"
      aria-label="Kiyut the friendly AI robot"
    >
      <path className="kiyut-antenna" d="M32 10V5" />
      <circle className="kiyut-antenna-tip" cx="32" cy="4" r="3" />
      <rect
        className="kiyut-head"
        x="9"
        y="12"
        width="46"
        height="42"
        rx="19"
      />
      <path className="kiyut-ear" d="M8 28H5v11h4m46-11h4v11h-4" />
      <ellipse
        className="kiyut-eye kiyut-eye--left"
        cx="23"
        cy="32"
        rx="4"
        ry="5"
      />
      <ellipse
        className="kiyut-eye kiyut-eye--right"
        cx="41"
        cy="32"
        rx="4"
        ry="5"
      />
      <path className="kiyut-smile" d="M25 42q7 6 14 0" />
      {waving && (
        <g className="kiyut-wave">
          <path d="M49 39q8-5 9-13" />
          <path d="M56 24l3 2-1 4" />
        </g>
      )}
      <circle className="kiyut-cheek" cx="16" cy="40" r="2" />
      <circle className="kiyut-cheek" cx="48" cy="40" r="2" />
    </svg>
  );
}
