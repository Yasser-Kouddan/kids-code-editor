import { useState, useEffect, useRef } from "react";
import { clamp } from "../utils/clamp";
import { safeText } from "../utils/safeText";
import { safeColor } from "../utils/safeColor";

function KidCodingIllustration() {
  return (
    <svg width="160" height="130" viewBox="0 0 160 130" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="A kid coding on a computer">
      {/* Monitor */}
      <rect x="30" y="20" width="100" height="70" rx="8" fill="#7C5CFC" opacity="0.15" stroke="#7C5CFC" strokeWidth="3"/>
      <rect x="36" y="26" width="88" height="56" rx="5" fill="#1A1F35"/>
      {/* Screen content - code lines */}
      <rect x="44" y="34" width="30" height="4" rx="2" fill="#7DD3FC"/>
      <rect x="78" y="34" width="18" height="4" rx="2" fill="#86EFAC"/>
      <rect x="44" y="42" width="20" height="4" rx="2" fill="#FCA5A5"/>
      <rect x="68" y="42" width="32" height="4" rx="2" fill="#FCD34D"/>
      <rect x="44" y="50" width="50" height="4" rx="2" fill="#94A3B8"/>
      <rect x="44" y="58" width="24" height="4" rx="2" fill="#86EFAC"/>
      <rect x="72" y="58" width="16" height="4" rx="2" fill="#7DD3FC"/>
      {/* Cursor blink */}
      <rect x="91" y="58" width="3" height="4" rx="1" fill="#FFD166"/>
      {/* Monitor stand */}
      <rect x="72" y="90" width="16" height="8" rx="2" fill="#7C5CFC" opacity="0.4"/>
      <rect x="60" y="97" width="40" height="5" rx="2" fill="#7C5CFC" opacity="0.3"/>
      {/* Kid body */}
      <ellipse cx="80" cy="120" rx="18" ry="8" fill="#FFD166" opacity="0.5"/>
      {/* Stars around */}
      <text x="12" y="30" fontSize="14">⭐</text>
      <text x="136" y="28" fontSize="12">✨</text>
      <text x="8" y="80" fontSize="12">🎮</text>
      <text x="140" y="80" fontSize="12">💡</text>
    </svg>
  );
}

export default function PreviewPanel({ state, focusedField }) {
  const [pulsing, setPulsing] = useState(false);
  const [buttonWiggle, setButtonWiggle] = useState(false);
  const prevStateRef = useRef(state);

  useEffect(() => {
    if (prevStateRef.current !== state) {
      setPulsing(true);
      const t = setTimeout(() => setPulsing(false), 400);
      prevStateRef.current = state;
      return () => clearTimeout(t);
    }
  }, [state]);

  const highlighted = (key) =>
    focusedField && focusedField === key ? "preview-highlighted" : "";

  const isNameFocused =
    focusedField === "myName" ||
    focusedField === "nameColor" ||
    focusedField === "nameFontSize" ||
    focusedField === "nameFontFamily" ||
    focusedField === "nameTextAlign";

  const isBioFocused =
    focusedField === "bioLine1" ||
    focusedField === "bioInterest1" ||
    focusedField === "bioLine2" ||
    focusedField === "bioFavColor" ||
    focusedField === "bioFontSize" ||
    focusedField === "bioTextAlign" ||
    focusedField === "bioColor";

  const isButtonFocused =
    focusedField === "buttonText" ||
    focusedField === "buttonBg" ||
    focusedField === "buttonColor" ||
    focusedField === "buttonFontSize" ||
    focusedField === "buttonPadding" ||
    focusedField === "buttonBorderRadius" ||
    focusedField === "buttonBorderStyle" ||
    focusedField === "buttonBorderWidth" ||
    focusedField === "buttonBorderColor";

  return (
    <div className="preview-panel">
      <div className="browser-chrome">
        <div className="browser-dots">
          <span className="dot dot-red" />
          <span className="dot dot-yellow" />
          <span className="dot dot-green" />
        </div>
        <div className="browser-url">✨ my-first-website.kids</div>
      </div>

      <div className={`preview-area${pulsing ? " updated" : ""}`}>
        <div className="live-indicator">
          <span className={`live-dot${pulsing ? " pulse" : ""}`} />
          <span className="live-label">live</span>
        </div>

        <div
          className="preview-page"
          style={{
            backgroundColor: safeColor(state.pageBackground),
            fontFamily: state.pageFontFamily,
            color: safeColor(state.bodyTextColor),
            padding: "40px",
            minHeight: "100%",
            transition: "all 0.2s ease",
          }}
        >
          <h1
            className={isNameFocused ? "preview-highlighted" : ""}
            style={{
              color: safeColor(state.nameColor),
              fontSize: `${clamp(state.nameFontSize, 10, 120)}px`,
              fontFamily: state.nameFontFamily,
              textAlign: state.nameTextAlign,
              transition: "all 0.2s ease",
              margin: "0 0 24px 0",
            }}
          >
            {safeText(state.myName) || "Your Name"}
          </h1>

          <p
            className={isBioFocused ? "preview-highlighted" : ""}
            style={{
              color: safeColor(state.bioColor),
              fontSize: `${clamp(state.bioFontSize, 10, 80)}px`,
              textAlign: state.bioTextAlign,
              transition: "all 0.2s ease",
              lineHeight: 1.6,
              margin: "0 0 32px 0",
            }}
          >
            {safeText(state.bioLine1)}{" "}
            <strong>{safeText(state.bioInterest1)}</strong> 🎮
            <br />
            {safeText(state.bioLine2)}{" "}
            <strong>{safeText(state.bioFavColor)}</strong> 🎨
          </p>

          <div style={{ textAlign: "center", margin: "28px 0" }}>
            <KidCodingIllustration />
          </div>

          <div style={{ textAlign: "center", marginTop: "32px" }}>
            <button
              className={`preview-button${isButtonFocused ? " preview-highlighted" : ""}${buttonWiggle ? " wiggle" : ""}`}
              style={{
                backgroundColor: safeColor(state.buttonBg),
                color: safeColor(state.buttonColor),
                fontSize: `${clamp(state.buttonFontSize, 10, 60)}px`,
                padding: `${clamp(state.buttonPadding, 0, 80)}px ${clamp(state.buttonPadding * 2, 0, 120)}px`,
                borderRadius: `${clamp(state.buttonBorderRadius, 0, 100)}px`,
                borderStyle: state.buttonBorderStyle,
                borderWidth: `${clamp(state.buttonBorderWidth, 0, 20)}px`,
                borderColor: safeColor(state.buttonBorderColor),
                cursor: "pointer",
                transition: "all 0.2s ease",
                fontFamily: "inherit",
              }}
              onClick={() => {
                setButtonWiggle(true);
                setTimeout(() => setButtonWiggle(false), 500);
              }}
            >
              {safeText(state.buttonText) || "Click me!"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
