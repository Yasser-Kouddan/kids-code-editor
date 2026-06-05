import { useState, useRef } from "react";

export default function CodeSelect({
  stateKey,
  value,
  options,
  hint,
  onChange,
  onFocus,
  onBlur,
}) {
  const [showHint, setShowHint] = useState(false);
  const hintTimer = useRef(null);

  const showTooltip = () => {
    clearTimeout(hintTimer.current);
    setShowHint(true);
    hintTimer.current = setTimeout(() => setShowHint(false), 4000);
  };

  return (
    <span className="code-input-wrap">
      <select
        className="code-select"
        value={value}
        onChange={(e) => onChange(stateKey, e.target.value)}
        onFocus={() => onFocus && onFocus(stateKey)}
        onBlur={() => onBlur && onBlur()}
      >
        {options.map((opt) => {
          const val = typeof opt === "string" ? opt : opt.value;
          const label = typeof opt === "string" ? opt : opt.label;
          return (
            <option
              key={val}
              value={val}
              style={
                opt.value && opt.value.includes(" ")
                  ? { fontFamily: opt.value }
                  : {}
              }
            >
              {label}
            </option>
          );
        })}
      </select>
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
          {showHint && <span className="hint-tooltip">{hint}</span>}
        </span>
      )}
    </span>
  );
}
