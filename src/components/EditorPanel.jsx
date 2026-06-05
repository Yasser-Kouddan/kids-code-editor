import { useRef, useEffect } from "react";
import SectionTabs from "./SectionTabs";
import CodeBlock from "./CodeBlock";
import { SECTIONS } from "../constants/sections";

export default function EditorPanel({
  activeSection,
  unlockedSections,
  state,
  onChange,
  onFocus,
  onBlur,
  onSectionSelect,
}) {
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [activeSection]);

  const section = SECTIONS.find((s) => s.id === activeSection);

  return (
    <div className="editor-panel">
      <SectionTabs
        activeSection={activeSection}
        unlockedSections={unlockedSections}
        onSelect={onSectionSelect}
      />
      <div className="editor-scroll" ref={scrollRef}>
        {section &&
          section.blocks.map((block, idx) => (
            <CodeBlock
              key={idx}
              block={block}
              state={state}
              onChange={onChange}
              onFocus={onFocus}
              onBlur={onBlur}
            />
          ))}
      </div>
    </div>
  );
}
