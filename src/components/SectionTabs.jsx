import { SECTIONS } from "../constants/sections";

export default function SectionTabs({ activeSection, unlockedSections, onSelect }) {
  return (
    <div className="section-tabs">
      {SECTIONS.map((section, idx) => {
        const isLocked = !unlockedSections.includes(section.id);
        const isActive = activeSection === section.id;
        return (
          <button
            key={section.id}
            className={`section-tab${isActive ? " active" : ""}${isLocked ? " locked" : ""}`}
            onClick={() => !isLocked && onSelect(section.id)}
            disabled={isLocked}
            title={isLocked ? "Finish the previous section to unlock!" : ""}
          >
            <span className="tab-emoji">{isLocked ? "🔒" : section.emoji}</span>
            <span className="tab-label">{section.label}</span>
          </button>
        );
      })}
    </div>
  );
}
