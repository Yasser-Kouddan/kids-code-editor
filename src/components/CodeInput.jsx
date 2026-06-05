import { useState, useRef, useEffect } from "react";

export default function CodeInput({
  stateKey,
  value,
  inputType,
  min,
  max,
  hint,
  onChange,
  onFocus,
  onBlur,
}) {
  const [showHint, setShowHint] = useState(false);
  const [flashing, setFlashing] = useState(false);
  const inputRef = useRef(null);
  const mirrorRef = useRef(null);
  const hintTimer = useRef(null);

  useEffect(() => {
    if (mirrorRef.current && inputRef.current) {
      inputRef.current.style.width = mirrorRef.current.offsetWidth + 16 + "px";
    }
  }, [value]);

  const handleChange = (e) => {
    setFlashing(true);
    setTimeout(() => setFlashing(false), 400);
    onChange(stateKey, e.target.value);
  };

  const handleBlur = (e) => {
    if (inputType === "number" && min !== undefined && max !== undefined) {
      const clamped = Math.min(
        Math.max(parseInt(e.target.value, 10) || min, min),
        max
      );
      onChange(stateKey, clamped);
    }
    onBlur && onBlur();
  };

  const showTooltip = () => {
    clearTimeout(hintTimer.current);
    setShowHint(true);
    hintTimer.current = setTimeout(() => setShowHint(false), 4000);
  };

  const colorValue =
    inputType === "color" ? String(value).trim() : null;

  return (
    <span className="code-input-wrap">
      <span
        ref={mirrorRef}
        className="code-input-mirror"
        aria-hidden="true"
      >
        {String(value) || "x"}
      </span>
      <input
        ref={inputRef}
        className={`code-input${inputType === "number" ? " type-number" : ""}${inputType === "color" ? " type-color" : ""}${flashing ? " updated" : ""}`}
        style={
          inputType === "color"
            ? { borderLeftColor: colorValue || "#7C5CFC" }
            : {}
        }
        type={inputType === "number" ? "number" : "text"}
        value={value}
        min={inputType === "number" ? min : undefined}
        max={inputType === "number" ? max : undefined}
        placeholder="type here..."
        onChange={handleChange}
        onFocus={() => onFocus && onFocus(stateKey)}
        onBlur={handleBlur}
      />
      {hint && (
        <span className="hint-wrap">
          <button
            className="hint-btn"
            onMouseEnter={showTooltip}
            onFocus={showTooltip}
            onClick={showTooltip}
            tabIndex={-1}
            aria-label="Show hint"
          >
            ?
          </button>
          {showHint && (
            <span className="hint-tooltip">{hint}</span>
          )}
        </span>
      )}
    </span>
  );
}
