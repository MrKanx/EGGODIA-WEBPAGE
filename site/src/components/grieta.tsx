/** Grieta de cascarón del color del mundo, en el borde de arriba de una sección. TinteMundos la dibuja al llegar. */
export function Grieta() {
  return (
    <svg
      data-grieta
      aria-hidden="true"
      className="grieta-mundo"
      viewBox="0 0 1200 18"
      preserveAspectRatio="none"
      fill="none"
    >
      <polyline
        points="0,9 70,9 96,3 122,15 150,5 176,13 205,9 520,9 548,2 570,16 594,4 616,14 640,9 980,9 1004,4 1030,15 1056,3 1080,12 1104,9 1200,9"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinejoin="round"
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
        opacity="0.75"
      />
    </svg>
  );
}
