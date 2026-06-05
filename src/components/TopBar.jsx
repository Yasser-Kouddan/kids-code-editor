import { useState } from "react";
import ProgressStars from "./ProgressStars";

export default function TopBar({ completedSections, animatingStar, onReset }) {
  const [showConfirm, setShowConfirm] = useState(false);

  return (
    <div className="top-bar">
      <div className="top-bar-logo">
        <span className="logo-icon">&lt;/&gt;</span>
        <span className="logo-text">KidsCode</span>
      </div>

      <ProgressStars
        completedSections={completedSections}
        animatingStar={animatingStar}
      />

      <div className="top-bar-right">
        {showConfirm ? (
          <div className="reset-confirm">
            <span className="reset-msg">Start over? You&#39;ll lose your changes! 😮</span>
            <button
              className="reset-yes"
              onClick={() => {
                onReset();
                setShowConfirm(false);
              }}
            >
              Yes, reset
            </button>
            <button
              className="reset-no"
              onClick={() => setShowConfirm(false)}
            >
              No, keep it
            </button>
          </div>
        ) : (
          <button
            className="reset-btn"
            onClick={() => setShowConfirm(true)}
          >
            🔄 Reset
          </button>
        )}
      </div>
    </div>
  );
}
