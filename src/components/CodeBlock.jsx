import CodeInput from "./CodeInput";
import CodeSelect from "./CodeSelect";

export default function CodeBlock({ block, state, onChange, onFocus, onBlur }) {
  const renderToken = (token, idx) => {
    if (token.type === "input") {
      return (
        <CodeInput
          key={idx}
          stateKey={token.stateKey}
          value={state[token.stateKey]}
          inputType={token.inputType}
          min={token.min}
          max={token.max}
          hint={token.hint}
          onChange={onChange}
          onFocus={onFocus}
          onBlur={onBlur}
        />
      );
    }
    if (token.type === "select") {
      return (
        <CodeSelect
          key={idx}
          stateKey={token.stateKey}
          value={state[token.stateKey]}
          options={token.options}
          hint={token.hint}
          onChange={onChange}
          onFocus={onFocus}
          onBlur={onBlur}
        />
      );
    }
    if (token.type === "unit") {
      return (
        <span key={idx} className="syntax-unit">
          {token.content}
        </span>
      );
    }
    return null;
  };

  const renderLine = (line, idx) => {
    if (line.type === "code") {
      return (
        <div key={idx} className="code-line">
          <span className="syntax-tag">{line.content}</span>
          {line.tokens && line.tokens.map(renderToken)}
        </div>
      );
    }
    if (line.type === "property") {
      return (
        <div key={idx} className="code-line">
          <span className="syntax-prop">{"  " + line.prop}</span>
          <span className="syntax-punct">: </span>
          {line.tokens && line.tokens.map(renderToken)}
          <span className="syntax-punct">;</span>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="code-block">
      <span className="lang-badge">{block.language}</span>
      <div className="code-lines">{block.lines.map(renderLine)}</div>
    </div>
  );
}
