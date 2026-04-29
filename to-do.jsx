import { useState } from "react";

const palette = {
  bg: "#0B0F14",
  surface: "#131920",
  border: "#1E2730",
  accent: "#E8C56D",
  accentMuted: "rgba(232, 197, 109, 0.12)",
  text: "#E4E8EC",
  textMuted: "#7A8696",
};

const tasks = [
  { id: 1, text: "Set up project structure", done: true },
  { id: 2, text: "Design component library", done: true },
  { id: 3, text: "Build authentication flow", done: false },
  { id: 4, text: "Connect API endpoints", done: false },
  { id: 5, text: "Write unit tests", done: false },
];

export default function App() {
  const [items, setItems] = useState(tasks);
  const [input, setInput] = useState("");
  const [activeTab, setActiveTab] = useState("all");

  const toggle = (id) =>
    setItems((prev) =>
      prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t))
    );

  const addItem = () => {
    if (!input.trim()) return;
    setItems((prev) => [
      ...prev,
      { id: Date.now(), text: input.trim(), done: false },
    ]);
    setInput("");
  };

  const remove = (id) => setItems((prev) => prev.filter((t) => t.id !== id));

  const filtered =
    activeTab === "all"
      ? items
      : activeTab === "active"
      ? items.filter((t) => !t.done)
      : items.filter((t) => t.done);

  const doneCount = items.filter((t) => t.done).length;
  const progress = items.length ? (doneCount / items.length) * 100 : 0;

  return (
    <div style={styles.wrapper}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=Outfit:wght@300;500;700&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        ::selection { background: ${palette.accent}; color: ${palette.bg}; }
        input::placeholder { color: ${palette.textMuted}; }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(8px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes barGrow {
          from { width: 0%; }
        }
      `}</style>

      <div style={styles.container}>
        {/* Header */}
        <div style={styles.header}>
          <div style={styles.logoRow}>
            <div style={styles.logoDot} />
            <span style={styles.logoText}>react.project</span>
          </div>
          <span style={styles.version}>v0.1.0</span>
        </div>

        {/* Progress */}
        <div style={styles.progressSection}>
          <div style={styles.progressLabel}>
            <span style={styles.progressTitle}>Progress</span>
            <span style={styles.progressCount}>
              {doneCount}/{items.length}
            </span>
          </div>
          <div style={styles.progressTrack}>
            <div
              style={{
                ...styles.progressBar,
                width: `${progress}%`,
                animation: "barGrow 0.6s ease-out",
              }}
            />
          </div>
        </div>

        {/* Tabs */}
        <div style={styles.tabs}>
          {["all", "active", "done"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              style={{
                ...styles.tab,
                ...(activeTab === tab ? styles.tabActive : {}),
              }}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Input */}
        <div style={styles.inputRow}>
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && addItem()}
            placeholder="Add a new task…"
            style={styles.input}
          />
          <button onClick={addItem} style={styles.addBtn}>
            +
          </button>
        </div>

        {/* List */}
        <div style={styles.list}>
          {filtered.length === 0 && (
            <p style={styles.empty}>
              {activeTab === "done"
                ? "Nothing completed yet."
                : activeTab === "active"
                ? "All caught up!"
                : "Add your first task above."}
            </p>
          )}
          {filtered.map((item, i) => (
            <div
              key={item.id}
              style={{
                ...styles.item,
                animation: `fadeIn 0.3s ease ${i * 0.04}s both`,
              }}
            >
              <button
                onClick={() => toggle(item.id)}
                style={{
                  ...styles.checkbox,
                  ...(item.done ? styles.checkboxDone : {}),
                }}
              >
                {item.done && (
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                    <path
                      d="M2.5 6.5L5 9L9.5 3.5"
                      stroke={palette.bg}
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                )}
              </button>
              <span
                style={{
                  ...styles.itemText,
                  ...(item.done ? styles.itemTextDone : {}),
                }}
              >
                {item.text}
              </span>
              <button onClick={() => remove(item.id)} style={styles.removeBtn}>
                ×
              </button>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div style={styles.footer}>
          <span style={styles.footerText}>
            Built with React — {new Date().getFullYear()}
          </span>
        </div>
      </div>
    </div>
  );
}

const styles = {
  wrapper: {
    minHeight: "100vh",
    background: palette.bg,
    display: "flex",
    justifyContent: "center",
    padding: "40px 16px",
    fontFamily: "'Outfit', sans-serif",
    color: palette.text,
  },
  container: {
    width: "100%",
    maxWidth: 480,
    display: "flex",
    flexDirection: "column",
    gap: 24,
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  logoRow: { display: "flex", alignItems: "center", gap: 10 },
  logoDot: {
    width: 10,
    height: 10,
    borderRadius: "50%",
    background: palette.accent,
    boxShadow: `0 0 12px ${palette.accent}`,
  },
  logoText: {
    fontFamily: "'DM Mono', monospace",
    fontSize: 16,
    fontWeight: 500,
    color: palette.text,
    letterSpacing: "-0.02em",
  },
  version: {
    fontFamily: "'DM Mono', monospace",
    fontSize: 12,
    color: palette.textMuted,
    background: palette.surface,
    padding: "4px 10px",
    borderRadius: 6,
    border: `1px solid ${palette.border}`,
  },
  progressSection: { display: "flex", flexDirection: "column", gap: 8 },
  progressLabel: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "baseline",
  },
  progressTitle: { fontSize: 13, color: palette.textMuted, fontWeight: 300 },
  progressCount: {
    fontFamily: "'DM Mono', monospace",
    fontSize: 13,
    color: palette.accent,
  },
  progressTrack: {
    height: 4,
    background: palette.surface,
    borderRadius: 2,
    overflow: "hidden",
  },
  progressBar: {
    height: "100%",
    background: palette.accent,
    borderRadius: 2,
    transition: "width 0.4s ease",
  },
  tabs: {
    display: "flex",
    gap: 4,
    background: palette.surface,
    padding: 4,
    borderRadius: 10,
    border: `1px solid ${palette.border}`,
  },
  tab: {
    flex: 1,
    padding: "8px 0",
    fontSize: 13,
    fontFamily: "'Outfit', sans-serif",
    fontWeight: 500,
    color: palette.textMuted,
    background: "transparent",
    border: "none",
    borderRadius: 8,
    cursor: "pointer",
    textTransform: "capitalize",
    transition: "all 0.2s ease",
  },
  tabActive: {
    background: palette.accentMuted,
    color: palette.accent,
  },
  inputRow: { display: "flex", gap: 8 },
  input: {
    flex: 1,
    padding: "12px 16px",
    fontSize: 14,
    fontFamily: "'Outfit', sans-serif",
    color: palette.text,
    background: palette.surface,
    border: `1px solid ${palette.border}`,
    borderRadius: 10,
    outline: "none",
    transition: "border-color 0.2s",
  },
  addBtn: {
    width: 44,
    height: 44,
    fontSize: 20,
    fontWeight: 300,
    color: palette.bg,
    background: palette.accent,
    border: "none",
    borderRadius: 10,
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    transition: "opacity 0.2s",
  },
  list: {
    display: "flex",
    flexDirection: "column",
    gap: 6,
    minHeight: 120,
  },
  empty: {
    textAlign: "center",
    color: palette.textMuted,
    fontSize: 14,
    fontWeight: 300,
    padding: "32px 0",
  },
  item: {
    display: "flex",
    alignItems: "center",
    gap: 12,
    padding: "12px 14px",
    background: palette.surface,
    borderRadius: 10,
    border: `1px solid ${palette.border}`,
    transition: "border-color 0.2s",
  },
  checkbox: {
    width: 22,
    height: 22,
    borderRadius: 6,
    border: `1.5px solid ${palette.border}`,
    background: "transparent",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
    transition: "all 0.2s",
  },
  checkboxDone: {
    background: palette.accent,
    borderColor: palette.accent,
  },
  itemText: {
    flex: 1,
    fontSize: 14,
    fontWeight: 300,
    transition: "all 0.2s",
  },
  itemTextDone: {
    textDecoration: "line-through",
    color: palette.textMuted,
  },
  removeBtn: {
    width: 24,
    height: 24,
    fontSize: 16,
    color: palette.textMuted,
    background: "transparent",
    border: "none",
    borderRadius: 6,
    cursor: "pointer",
    opacity: 0.5,
    transition: "opacity 0.2s",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  footer: {
    textAlign: "center",
    paddingTop: 16,
    borderTop: `1px solid ${palette.border}`,
  },
  footerText: {
    fontFamily: "'DM Mono', monospace",
    fontSize: 11,
    color: palette.textMuted,
    letterSpacing: "0.02em",
  },
};