import { useState, useCallback } from "react";
import TopBar from "./components/TopBar";
import PreviewPanel from "./components/PreviewPanel";
import EditorPanel from "./components/EditorPanel";
import { initialState } from "./constants/initialState";
import { SECTIONS } from "./constants/sections";
import "./App.css";

function getSectionKeys(sectionId) {
  const section = SECTIONS.find((s) => s.id === sectionId);
  if (!section) return [];
  const keys = [];
  section.blocks.forEach((block) => {
    block.lines.forEach((line) => {
      if (line.tokens) {
        line.tokens.forEach((token) => {
          if (token.stateKey) keys.push(token.stateKey);
        });
      }
    });
  });
  return keys;
}

function isSectionStarted(sectionId, state) {
  const keys = getSectionKeys(sectionId);
  return keys.some((key) => state[key] !== initialState[key]);
}

function isSectionComplete(sectionId, state) {
  const keys = getSectionKeys(sectionId);
  return keys.length > 0 && keys.every((key) => state[key] !== initialState[key]);
}

export default function App() {
  const [state, setState] = useState({ ...initialState });
  const [activeSection, setActiveSection] = useState("name");
  const [focusedField, setFocusedField] = useState(null);
  const [animatingStar, setAnimatingStar] = useState(null);

  const SECTION_IDS = SECTIONS.map((s) => s.id);

  const unlockedSections = SECTION_IDS.filter((id, idx) => {
    if (idx === 0) return true;
    return isSectionStarted(SECTION_IDS[idx - 1], state);
  });

  const completedSections = SECTION_IDS.filter((id) =>
    isSectionComplete(id, state)
  );

  const handleChange = useCallback((key, value) => {
    setState((prev) => {
      const next = { ...prev, [key]: value };
      const sectionOfKey = SECTIONS.find((section) =>
        getSectionKeys(section.id).includes(key)
      );
      if (sectionOfKey) {
        const wasComplete = isSectionComplete(sectionOfKey.id, prev);
        const nowComplete = isSectionComplete(sectionOfKey.id, next);
        if (!wasComplete && nowComplete) {
          setAnimatingStar(sectionOfKey.id);
          setTimeout(() => setAnimatingStar(null), 700);
        }
      }
      return next;
    });
  }, []);

  const handleReset = () => {
    setState({ ...initialState });
    setActiveSection("name");
    setFocusedField(null);
  };

  return (
    <div className="app">
      <div className="mobile-warn">
        <div className="mobile-warn-inner">
          <div className="mobile-warn-emoji">🖥️</div>
          <p>
            This app works best on a bigger screen!
            <br />
            Ask your teacher for help.
          </p>
        </div>
      </div>

      <div className="app-inner">
        <TopBar
          completedSections={completedSections}
          animatingStar={animatingStar}
          onReset={handleReset}
        />
        <div className="main-layout">
          <PreviewPanel state={state} focusedField={focusedField} />
          <EditorPanel
            activeSection={activeSection}
            unlockedSections={unlockedSections}
            state={state}
            onChange={handleChange}
            onFocus={setFocusedField}
            onBlur={() => setFocusedField(null)}
            onSectionSelect={setActiveSection}
          />
        </div>
      </div>
    </div>
  );
}
