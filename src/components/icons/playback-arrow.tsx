export default function PlaybackArrow({direction}: {direction:"left"| "right"}) {
  return (
    <svg
      width="38"
      height="26"
      viewBox="0 0 38 26"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{
        transform: direction == "left" ? "scaleX(1)" : "scaleX(-1)",
      }}
    >
      <path
        fill-rule="evenodd"
        clip-rule="evenodd"
        d="M37.9679 24.7506C37.9679 25.5917 37.0574 26.1174 36.329 25.6968L24.311 18.7575C23.5826 18.3369 22.672 18.8626 22.672 19.7037V24.7507C22.672 25.5918 21.7615 26.1175 21.0331 25.6969L0.546305 13.8687C-0.182102 13.4482 -0.182102 12.3968 0.546305 11.9763L21.0331 0.148033C21.7615 -0.272522 22.672 0.253165 22.672 1.09427V6.14037C22.672 6.98146 23.5826 7.50715 24.311 7.0866L36.329 0.148012C37.0574 -0.272536 37.9679 0.253152 37.9679 1.09425V24.7506Z"
        fill="white"
      />
    </svg>
  );
}
