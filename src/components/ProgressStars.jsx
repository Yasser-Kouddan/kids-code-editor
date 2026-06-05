import { SECTIONS } from "../constants/sections";

function Star({ filled, animating }) {
  return (
    <svg
      className={`progress-star${filled ? " filled" : ""}${animating ? " bounce" : ""}`}
      width="28"
      height="28"
      viewBox="0 0 24 24"
      fill={filled ? "#FFD166" : "none"}
      stroke={filled ? "#FFD166" : "#C4C9E8"}
      strokeWidth="2"
    >
      <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26" />
    </svg>
  );
}

export default function ProgressStars({ completedSections, animatingStar }) {
  return (
    <div className="progress-stars">
      {SECTIONS.map((section) => (
        <Star
          key={section.id}
          filled={completedSections.includes(section.id)}
          animating={animatingStar === section.id}
        />
      ))}
    </div>
  );
}
