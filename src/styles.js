/*
 * All styles are scoped under capy-* class names or plugin-owned keyframes.
 * UI surfaces use only the DSH alias tokens reported by Theme.listTokens.
 * Literal colours are reserved for the illustration canvas and the capybara art.
 */
const STYLES = `
.capy-page {
  height: 100%;
  min-height: 0;
  overflow-x: hidden;
  overflow-y: auto;
  container-type: inline-size;
  box-sizing: border-box;
  color: var(--dsw-alias-label-primary);
  background:
    radial-gradient(760px 380px at 10% -6%, color-mix(in srgb, var(--dsw-alias-brand-primary) 8%, transparent), transparent 68%),
    radial-gradient(680px 340px at 94% 2%, color-mix(in srgb, var(--dsw-alias-state-warn-primary) 7%, transparent), transparent 70%),
    var(--dsw-alias-bg-base);
  font-family: inherit;
  -webkit-font-smoothing: antialiased;
}
.capy-page *,
.capy-overlay * {
  box-sizing: border-box;
}
.capy-container {
  width: 100%;
  max-width: 1080px;
  margin: 0 auto;
  padding: clamp(24px, 4vw, 42px) clamp(18px, 3.2vw, 38px) 52px;
}
.capy-icon { display: block; flex: none; }

/* ---------- Header ---------- */
.capy-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 20px 28px;
  margin-bottom: 24px;
}
.capy-brand {
  display: flex;
  align-items: center;
  gap: 15px;
  min-width: 0;
}
.capy-brand-mark {
  flex: none;
  display: grid;
  place-items: center;
  width: 54px;
  height: 54px;
  border-radius: 18px;
  border: 1px solid color-mix(in srgb, var(--dsw-alias-state-warn-primary) 24%, var(--dsw-alias-border-l1));
  background: color-mix(in srgb, var(--dsw-alias-state-warn-primary) 14%, var(--dsw-alias-bg-layer-1));
  box-shadow: 0 10px 24px -16px color-mix(in srgb, var(--dsw-alias-label-primary) 36%, transparent);
}
.capy-brand-copy { min-width: 0; }
.capy-eyebrow {
  display: block;
  margin-bottom: 3px;
  color: var(--dsw-alias-brand-primary);
  font-size: 10.5px;
  font-weight: 750;
  line-height: 1.4;
  letter-spacing: 0.16em;
}
.capy-title {
  margin: 0;
  color: var(--dsw-alias-label-primary);
  font-size: clamp(24px, 3vw, 32px);
  font-weight: 720;
  line-height: 1.25;
  letter-spacing: -0.02em;
}
.capy-subtitle {
  max-width: 620px;
  margin: 6px 0 0;
  color: var(--dsw-alias-label-secondary);
  font-size: 13.5px;
  line-height: 1.65;
}
.capy-header-actions {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 10px;
  padding-top: 7px;
}
.capy-status {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  height: 34px;
  padding: 0 12px;
  border: 1px solid var(--dsw-alias-border-l1);
  border-radius: 999px;
  color: var(--dsw-alias-label-secondary);
  background: var(--dsw-alias-bg-layer-1);
  font-size: 12px;
  font-weight: 550;
  line-height: 1;
  white-space: nowrap;
}
.capy-status-dot {
  flex: none;
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--dsw-alias-state-success-primary);
}
.capy-status[data-tone="brand"] .capy-status-dot { background: var(--dsw-alias-brand-primary); }
.capy-status[data-tone="warn"] .capy-status-dot { background: var(--dsw-alias-state-warn-primary); }
.capy-toggle {
  appearance: none;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  height: 36px;
  margin: 0;
  padding: 0 7px 0 12px;
  border: 1px solid var(--dsw-alias-border-l1);
  border-radius: 999px;
  color: var(--dsw-alias-label-primary);
  background: var(--dsw-alias-bg-layer-1);
  font: inherit;
  font-size: 12.5px;
  font-weight: 550;
  line-height: 1;
  cursor: pointer;
  transition: background-color 0.18s ease, border-color 0.18s ease;
}
.capy-toggle:hover {
  background: var(--dsw-alias-bg-layer-2);
  border-color: var(--dsw-alias-border-l2);
}
.capy-toggle:focus-visible,
.capy-action:focus-visible,
.capy-btn:focus-visible,
.capy-input:focus-visible,
.capy-overlay-pet:focus-visible,
.capy-dock-btn:focus-visible {
  outline: 2px solid var(--dsw-alias-brand-primary);
  outline-offset: 2px;
}
.capy-toggle-icon {
  display: inline-flex;
  color: var(--dsw-alias-label-secondary);
}
.capy-toggle-text { white-space: nowrap; }
.capy-switch {
  position: relative;
  flex: none;
  width: 34px;
  height: 20px;
  border-radius: 999px;
  /* Off state stays clearly visible in both themes: a mid-tone track with a contrasting base-coloured thumb. */
  background: var(--dsw-alias-label-secondary);
  transition: background-color 0.2s ease;
}
.capy-switch-thumb {
  position: absolute;
  top: 2px;
  left: 2px;
  width: 16px;
  height: 16px;
  border-radius: 50%;
  background: var(--dsw-alias-bg-base);
  box-shadow: 0 1px 3px color-mix(in srgb, var(--dsw-alias-label-primary) 26%, transparent);
  transition: transform 0.22s cubic-bezier(0.22, 0.8, 0.3, 1.1);
}
.capy-toggle[aria-checked="true"] .capy-switch { background: var(--dsw-alias-brand-primary); }
.capy-toggle[aria-checked="true"] .capy-switch-thumb { transform: translateX(14px); }

/* ---------- Hero card ---------- */
.capy-hero {
  display: grid;
  grid-template-columns: minmax(0, 1.06fr) minmax(320px, 0.94fr);
  overflow: hidden;
  border: 1px solid var(--dsw-alias-border-l1);
  border-radius: 28px;
  background: var(--dsw-alias-bg-layer-1);
  box-shadow: 0 22px 56px -36px color-mix(in srgb, var(--dsw-alias-label-primary) 32%, transparent);
}
.capy-stage {
  position: relative;
  isolation: isolate;
  display: flex;
  align-items: flex-end;
  justify-content: center;
  min-width: 0;
  min-height: 448px;
  margin: 10px 0 10px 10px;
  padding: 34px 24px 26px;
  overflow: hidden;
  border-radius: 21px;
  background:
    radial-gradient(circle at 22% 18%, #fff9e8 0%, transparent 44%),
    radial-gradient(circle at 80% 24%, #ffe9c5 0%, transparent 44%),
    linear-gradient(155deg, #fbf0d8 0%, #f8e4c6 48%, #f0d9b6 100%);
}
.capy-stage-backdrop {
  position: absolute;
  inset: 0;
  z-index: -2;
  width: 100%;
  height: 100%;
  pointer-events: none;
}
.capy-stage-tag,
.capy-stage-bubble {
  position: absolute;
  z-index: 3;
  max-width: calc(100% - 40px);
  pointer-events: none;
}
.capy-stage-tag {
  top: 20px;
  left: 20px;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 11px 6px 9px;
  border: 1px solid rgba(155, 111, 71, 0.16);
  border-radius: 999px;
  color: #765238;
  background: rgba(255, 250, 236, 0.74);
  font-size: 11.5px;
  font-weight: 600;
  line-height: 1.3;
  letter-spacing: 0.02em;
  white-space: nowrap;
  backdrop-filter: blur(6px);
}
.capy-stage-tag .capy-icon { color: #d9962f; }
.capy-stage-bubble {
  top: 20px;
  right: 20px;
  padding: 9px 14px;
  border: 1px solid rgba(157, 111, 71, 0.18);
  border-radius: 16px 16px 5px 16px;
  color: #684732;
  background: #fffaf0;
  box-shadow: 0 8px 20px rgba(106, 72, 45, 0.12);
  font-size: 13px;
  font-weight: 600;
  line-height: 1.55;
  animation: capy-stage-bubble-in 0.3s cubic-bezier(0.2, 0.8, 0.3, 1.15);
}
.capy-hero-pet {
  --capy-size: clamp(220px, 55cqw, 312px);
  position: relative;
  z-index: 1;
  filter: drop-shadow(0 14px 14px rgba(105, 68, 40, 0.1));
}
.capy-aside {
  display: flex;
  flex-direction: column;
  justify-content: center;
  min-width: 0;
  padding: 34px 34px 32px 30px;
}
.capy-aside-kicker {
  display: flex;
  align-items: center;
  gap: 6px;
  color: var(--dsw-alias-label-secondary);
  font-size: 11px;
  font-weight: 650;
  line-height: 1.4;
  letter-spacing: 0.07em;
}
.capy-aside-kicker .capy-icon { color: var(--dsw-alias-state-success-primary); }
.capy-pet-name {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px 10px;
  margin: 5px 0 0;
  color: var(--dsw-alias-label-primary);
  font-size: clamp(25px, 2.8vw, 31px);
  font-weight: 720;
  line-height: 1.3;
  letter-spacing: -0.02em;
}
.capy-level {
  display: inline-flex;
  align-items: center;
  height: 24px;
  padding: 0 9px;
  border-radius: 999px;
  color: var(--dsw-alias-brand-primary);
  background: color-mix(in srgb, var(--dsw-alias-brand-primary) 11%, transparent);
  font-size: 11.5px;
  font-weight: 650;
  line-height: 1;
  letter-spacing: 0;
  white-space: nowrap;
}
.capy-mood {
  margin: 9px 0 0;
  color: var(--dsw-alias-label-secondary);
  font-size: 13.5px;
  line-height: 1.72;
}
.capy-stats {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;
  margin-top: 20px;
}
.capy-stat {
  min-width: 0;
  padding: 11px 12px 12px;
  border: 1px solid color-mix(in srgb, var(--dsw-alias-border-l1) 76%, transparent);
  border-radius: 15px;
  background: var(--dsw-alias-bg-layer-2);
}
.capy-stat-head {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-bottom: 9px;
  min-width: 0;
}
.capy-stat-icon {
  flex: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  border-radius: 8px;
  background: color-mix(in srgb, currentColor 12%, transparent);
}
.capy-stat-label {
  min-width: 0;
  overflow: hidden;
  color: var(--dsw-alias-label-secondary);
  font-size: 12px;
  font-weight: 550;
  line-height: 1.4;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.capy-stat-value {
  flex: none;
  margin-left: auto;
  color: var(--dsw-alias-label-primary);
  font-size: 12.5px;
  font-weight: 700;
  line-height: 1.4;
  font-variant-numeric: tabular-nums;
}
.capy-stat-track {
  height: 6px;
  overflow: hidden;
  border-radius: 999px;
  background: color-mix(in srgb, var(--dsw-alias-label-secondary) 14%, transparent);
}
.capy-stat-fill {
  height: 100%;
  border-radius: inherit;
  transition: width 0.45s cubic-bezier(0.22, 0.8, 0.3, 1);
}
.capy-actions {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;
  margin-top: 20px;
}
.capy-action {
  appearance: none;
  display: inline-flex;
  align-items: center;
  gap: 9px;
  min-width: 0;
  min-height: 48px;
  margin: 0;
  padding: 10px 14px;
  border: 1px solid var(--dsw-alias-border-l1);
  border-radius: 15px;
  color: var(--dsw-alias-label-primary);
  background: var(--dsw-alias-bg-layer-2);
  font: inherit;
  font-size: 13.5px;
  font-weight: 600;
  line-height: 1.35;
  text-align: left;
  cursor: pointer;
  transition: transform 0.16s ease, background-color 0.18s ease, border-color 0.18s ease, box-shadow 0.18s ease;
}
.capy-action:hover {
  background: color-mix(in srgb, var(--dsw-alias-brand-primary) 6%, var(--dsw-alias-bg-layer-2));
  border-color: var(--dsw-alias-border-l2);
  transform: translateY(-1px);
  box-shadow: 0 8px 18px -12px color-mix(in srgb, var(--dsw-alias-label-primary) 34%, transparent);
}
.capy-action:active { transform: translateY(0) scale(0.98); }
.capy-action:disabled { opacity: 0.5; cursor: not-allowed; transform: none; box-shadow: none; }
.capy-action-primary {
  background: color-mix(in srgb, var(--dsw-alias-brand-primary) 12%, var(--dsw-alias-bg-layer-1));
  border-color: color-mix(in srgb, var(--dsw-alias-brand-primary) 32%, var(--dsw-alias-border-l1));
}
.capy-action-primary:hover {
  background: color-mix(in srgb, var(--dsw-alias-brand-primary) 17%, var(--dsw-alias-bg-layer-1));
  border-color: color-mix(in srgb, var(--dsw-alias-brand-primary) 46%, var(--dsw-alias-border-l1));
}
.capy-action[aria-pressed="true"] {
  background: color-mix(in srgb, var(--dsw-alias-brand-primary) 15%, var(--dsw-alias-bg-layer-1));
  border-color: color-mix(in srgb, var(--dsw-alias-brand-primary) 44%, var(--dsw-alias-border-l1));
}
.capy-action-icon {
  flex: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}
.capy-action-label { min-width: 0; overflow-wrap: anywhere; }
.capy-aside-hint {
  display: flex;
  align-items: flex-start;
  gap: 7px;
  margin: 16px 0 0;
  color: var(--dsw-alias-label-secondary);
  font-size: 11.5px;
  line-height: 1.65;
}
.capy-aside-hint .capy-icon { margin-top: 2px; opacity: 0.8; }

/* ---------- Journal & settings ---------- */
.capy-lower {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(300px, 100%), 1fr));
  align-items: stretch;
  gap: 18px;
  margin-top: 18px;
}
.capy-card {
  display: flex;
  flex-direction: column;
  min-width: 0;
  padding: 22px 24px;
  border: 1px solid var(--dsw-alias-border-l1);
  border-radius: 22px;
  background: var(--dsw-alias-bg-layer-1);
  box-shadow: 0 18px 44px -36px color-mix(in srgb, var(--dsw-alias-label-primary) 30%, transparent);
}
.capy-card-head {
  display: flex;
  align-items: center;
  gap: 11px;
  margin-bottom: 14px;
}
.capy-card-icon {
  flex: none;
  display: grid;
  place-items: center;
  width: 36px;
  height: 36px;
  border-radius: 12px;
  color: var(--dsw-alias-brand-primary);
  background: color-mix(in srgb, var(--dsw-alias-brand-primary) 11%, transparent);
}
.capy-card-icon-warm {
  color: var(--dsw-alias-state-warn-primary);
  background: color-mix(in srgb, var(--dsw-alias-state-warn-primary) 13%, transparent);
}
.capy-card-title {
  margin: 0;
  color: var(--dsw-alias-label-primary);
  font-size: 15.5px;
  font-weight: 680;
  line-height: 1.4;
  letter-spacing: -0.01em;
}
.capy-card-subtitle {
  margin: 2px 0 0;
  color: var(--dsw-alias-label-secondary);
  font-size: 12px;
  line-height: 1.5;
}
.capy-journal {
  display: flex;
  flex-direction: column;
  margin: 0;
  padding: 0;
  list-style: none;
}
.capy-log {
  display: flex;
  align-items: center;
  gap: 11px;
  min-width: 0;
  padding: 10px 0;
  border-top: 1px solid var(--dsw-alias-border-l1);
  animation: capy-log-in 0.28s ease both;
}
.capy-log:first-child { padding-top: 3px; border-top: 0; }
.capy-log-icon {
  flex: none;
  display: grid;
  place-items: center;
  width: 30px;
  height: 30px;
  border-radius: 10px;
  background: var(--dsw-alias-bg-layer-2);
}
.capy-log-text {
  flex: 1;
  min-width: 0;
  color: var(--dsw-alias-label-primary);
  font-size: 12.5px;
  line-height: 1.65;
}
.capy-log-time {
  flex: none;
  color: var(--dsw-alias-label-secondary);
  font-size: 11px;
  line-height: 1.5;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}
.capy-name-form {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.capy-label {
  color: var(--dsw-alias-label-primary);
  font-size: 12.5px;
  font-weight: 600;
  line-height: 1.5;
}
.capy-name-row {
  display: flex;
  align-items: stretch;
  gap: 8px;
}
.capy-input {
  flex: 1;
  min-width: 0;
  height: 38px;
  padding: 0 12px;
  border: 1px solid var(--dsw-alias-border-l1);
  border-radius: 11px;
  color: var(--dsw-alias-label-primary);
  background: var(--dsw-alias-bg-layer-2);
  font: inherit;
  font-size: 13px;
  line-height: 1.4;
  transition: border-color 0.16s ease, box-shadow 0.16s ease;
}
.capy-input::placeholder { color: var(--dsw-alias-label-secondary); opacity: 0.68; }
.capy-input:hover { border-color: var(--dsw-alias-border-l2); }
.capy-input:focus {
  border-color: var(--dsw-alias-brand-primary);
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--dsw-alias-brand-primary) 16%, transparent);
}
.capy-btn {
  appearance: none;
  flex: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  height: 38px;
  margin: 0;
  padding: 0 13px;
  border: 1px solid color-mix(in srgb, var(--dsw-alias-brand-primary) 30%, var(--dsw-alias-border-l1));
  border-radius: 11px;
  color: var(--dsw-alias-brand-primary);
  background: color-mix(in srgb, var(--dsw-alias-brand-primary) 12%, var(--dsw-alias-bg-layer-1));
  font: inherit;
  font-size: 12.5px;
  font-weight: 600;
  line-height: 1;
  white-space: nowrap;
  cursor: pointer;
  transition: background-color 0.16s ease, border-color 0.16s ease, transform 0.16s ease, opacity 0.16s ease;
}
.capy-btn:hover {
  background: color-mix(in srgb, var(--dsw-alias-brand-primary) 18%, var(--dsw-alias-bg-layer-1));
  border-color: color-mix(in srgb, var(--dsw-alias-brand-primary) 42%, var(--dsw-alias-border-l1));
}
.capy-btn:active { transform: scale(0.98); }
.capy-btn:disabled { opacity: 0.45; cursor: default; transform: none; }
.capy-btn-neutral {
  color: var(--dsw-alias-label-primary);
  background: var(--dsw-alias-bg-layer-2);
  border-color: var(--dsw-alias-border-l1);
}
.capy-btn-neutral:hover {
  background: var(--dsw-alias-bg-layer-1);
  border-color: var(--dsw-alias-border-l2);
}
.capy-hint {
  margin: 0;
  color: var(--dsw-alias-label-secondary);
  font-size: 11.5px;
  line-height: 1.65;
}
.capy-divider {
  height: 1px;
  margin: 16px 0;
  background: var(--dsw-alias-border-l1);
}
.capy-location-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px 16px;
}
.capy-location-copy { min-width: 0; }
.capy-location-copy .capy-hint { margin-top: 3px; }
.capy-visibility-note {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  margin-top: 15px;
  padding: 9px 11px;
  border-radius: 11px;
  color: var(--dsw-alias-label-secondary);
  background: var(--dsw-alias-bg-layer-2);
  font-size: 11.5px;
  line-height: 1.6;
}
.capy-presence-dot {
  flex: none;
  width: 6px;
  height: 6px;
  margin-top: 5px;
  border-radius: 50%;
  background: var(--dsw-alias-state-idle-primary);
}
.capy-visibility-note[data-on="true"] .capy-presence-dot { background: var(--dsw-alias-state-success-primary); }

/* ---------- Desktop pet sliders ---------- */
.capy-size {
  display: flex;
  flex-direction: column;
  gap: 8px;
  min-width: 0;
}
.capy-motion {
  display: flex;
  flex-direction: column;
  gap: 15px;
}
.capy-motion-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
}
.capy-motion-title {
  display: flex;
  flex-direction: column;
  gap: 3px;
  min-width: 0;
}
.capy-motion-reset {
  appearance: none;
  flex: none;
  margin: 0;
  padding: 3px 7px;
  border: 0;
  border-radius: 7px;
  color: var(--dsw-alias-brand-primary);
  background: transparent;
  font: inherit;
  font-size: 11.5px;
  font-weight: 600;
  line-height: 1.5;
  white-space: nowrap;
  cursor: pointer;
  transition: background-color 0.15s ease, color 0.15s ease;
}
.capy-motion-reset:hover:not(:disabled) {
  background: color-mix(in srgb, var(--dsw-alias-brand-primary) 11%, transparent);
}
.capy-motion-reset:disabled {
  color: var(--dsw-alias-label-secondary);
  opacity: 0.55;
  cursor: default;
}
.capy-motion-reset:focus-visible {
  outline: 2px solid var(--dsw-alias-brand-primary);
  outline-offset: 2px;
}
.capy-slider-row {
  display: flex;
  flex-direction: column;
  gap: 5px;
  min-width: 0;
}
.capy-slider-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 10px;
}
.capy-slider-label {
  color: var(--dsw-alias-label-primary);
  font-size: 12.5px;
  font-weight: 600;
  line-height: 1.5;
  cursor: pointer;
}
.capy-slider-value {
  flex: none;
  color: var(--dsw-alias-brand-primary);
  font-size: 12px;
  font-weight: 650;
  line-height: 1.5;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}
.capy-slider {
  appearance: none;
  -webkit-appearance: none;
  width: 100%;
  height: 24px;
  margin: 0;
  padding: 0;
  background: transparent;
  cursor: pointer;
  accent-color: var(--dsw-alias-brand-primary);
}
.capy-slider::-webkit-slider-runnable-track {
  height: 6px;
  border-radius: 999px;
  background: linear-gradient(
    to right,
    var(--dsw-alias-brand-primary) 0 var(--capy-slider-progress, 0%),
    color-mix(in srgb, var(--dsw-alias-label-secondary) 24%, transparent) var(--capy-slider-progress, 0%) 100%
  );
}
.capy-slider::-webkit-slider-thumb {
  -webkit-appearance: none;
  appearance: none;
  width: 18px;
  height: 18px;
  margin-top: -6px;
  border-radius: 50%;
  border: 2px solid var(--dsw-alias-brand-primary);
  background: var(--dsw-alias-bg-layer-1);
  box-shadow: 0 2px 6px -1px color-mix(in srgb, var(--dsw-alias-label-primary) 30%, transparent);
  transition: transform 0.15s ease, box-shadow 0.15s ease;
}
.capy-slider:hover::-webkit-slider-thumb { transform: scale(1.08); }
.capy-slider:active::-webkit-slider-thumb { transform: scale(1.16); }
.capy-slider:focus-visible { outline: none; }
.capy-slider:focus-visible::-webkit-slider-thumb {
  box-shadow: 0 0 0 4px color-mix(in srgb, var(--dsw-alias-brand-primary) 26%, transparent);
}
.capy-slider::-moz-range-track {
  height: 6px;
  border-radius: 999px;
  background: color-mix(in srgb, var(--dsw-alias-label-secondary) 24%, transparent);
}
.capy-slider::-moz-range-progress {
  height: 6px;
  border-radius: 999px;
  background: var(--dsw-alias-brand-primary);
}
.capy-slider::-moz-range-thumb {
  width: 14px;
  height: 14px;
  border-radius: 50%;
  border: 2px solid var(--dsw-alias-brand-primary);
  background: var(--dsw-alias-bg-layer-1);
}
.capy-slider-ticks {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 2px;
  padding: 0 1px;
}
.capy-slider-tick {
  appearance: none;
  margin: 0;
  padding: 2px 4px;
  border: 0;
  border-radius: 6px;
  color: var(--dsw-alias-label-secondary);
  background: transparent;
  font: inherit;
  font-size: 10.5px;
  font-weight: 500;
  line-height: 1.35;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
  cursor: pointer;
  transition: color 0.15s ease, background-color 0.15s ease;
}
.capy-slider-tick:hover {
  color: var(--dsw-alias-label-primary);
  background: color-mix(in srgb, var(--dsw-alias-label-primary) 8%, transparent);
}
.capy-slider-tick[data-active="true"] {
  color: var(--dsw-alias-brand-primary);
  font-weight: 700;
}
.capy-slider-tick:focus-visible {
  outline: 2px solid var(--dsw-alias-brand-primary);
  outline-offset: 1px;
}
.capy-footer {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  margin-top: 20px;
  color: var(--dsw-alias-label-secondary);
  font-size: 11.5px;
  line-height: 1.6;
  text-align: center;
}
.capy-footer .capy-icon { color: var(--dsw-alias-state-success-primary); opacity: 0.85; }

/* ---------- Floating pet overlay ---------- */
.capy-overlay {
  position: absolute;
  width: 152px;
  height: 152px;
  color: var(--dsw-alias-label-primary);
  font-family: inherit;
  pointer-events: none;
  touch-action: none;
  user-select: none;
  -webkit-user-select: none;
  z-index: 2;
}
.capy-overlay-pet {
  appearance: none;
  position: relative;
  display: block;
  width: 100%;
  height: 100%;
  margin: 0;
  padding: 0;
  border: 0;
  border-radius: 38%;
  color: inherit;
  background: transparent;
  cursor: grab;
  pointer-events: auto;
  touch-action: none;
  user-select: none;
  -webkit-user-select: none;
  -webkit-tap-highlight-color: transparent;
  outline: none;
  filter: drop-shadow(0 12px 14px rgba(46, 30, 18, 0.16));
  transition: filter 0.2s ease;
}
.capy-overlay-pet:focus-visible { outline-offset: 3px; }
.capy-overlay[data-dragging="true"] .capy-overlay-pet {
  cursor: grabbing;
  filter: drop-shadow(0 22px 18px rgba(46, 30, 18, 0.18));
}
.capy-overlay-bubble {
  position: absolute;
  left: 50%;
  bottom: calc(100% + 46px);
  transform: translateX(-50%);
  z-index: 4;
  width: max-content;
  max-width: 218px;
  padding: 8px 12px;
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: 15px 15px 15px 5px;
  color: var(--dsw-alias-label-primary);
  background: var(--dsw-alias-bg-overlay);
  box-shadow: 0 10px 24px -10px color-mix(in srgb, var(--dsw-alias-label-primary) 34%, transparent);
  font-size: 12.5px;
  font-weight: 550;
  line-height: 1.55;
  text-align: center;
  overflow-wrap: anywhere;
  pointer-events: none;
  animation: capy-overlay-bubble-in 0.28s cubic-bezier(0.2, 0.8, 0.3, 1.15);
}
.capy-overlay-dock {
  position: absolute;
  left: 50%;
  bottom: calc(100% - 2px);
  z-index: 3;
  display: flex;
  align-items: center;
  gap: 2px;
  padding: 4px;
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: 999px;
  background: var(--dsw-alias-bg-overlay);
  box-shadow:
    0 10px 26px -8px color-mix(in srgb, var(--dsw-alias-label-primary) 28%, transparent),
    0 2px 6px color-mix(in srgb, var(--dsw-alias-label-primary) 10%, transparent);
  opacity: 0;
  visibility: hidden;
  pointer-events: none;
  transform: translate(-50%, 6px) scale(0.96);
  transform-origin: 50% 100%;
  transition: opacity 0.16s ease, transform 0.18s cubic-bezier(0.2, 0.8, 0.3, 1.15), visibility 0s linear 0.16s;
}
.capy-overlay:hover .capy-overlay-dock,
.capy-overlay:has(:focus-visible) .capy-overlay-dock {
  opacity: 1;
  visibility: visible;
  pointer-events: auto;
  transform: translate(-50%, 0) scale(1);
  transition-delay: 0s;
}
.capy-overlay[data-dragging="true"] .capy-overlay-dock {
  opacity: 0;
  visibility: hidden;
  pointer-events: none;
}
.capy-dock-btn {
  appearance: none;
  display: grid;
  place-items: center;
  width: 30px;
  height: 30px;
  margin: 0;
  padding: 0;
  border: 0;
  border-radius: 50%;
  color: var(--dsw-alias-label-primary);
  background: transparent;
  cursor: pointer;
  transition: background-color 0.14s ease, transform 0.14s ease;
}
.capy-dock-btn:hover {
  background: color-mix(in srgb, var(--dsw-alias-label-primary) 9%, transparent);
}
.capy-dock-btn[data-tone="error"]:hover { background: color-mix(in srgb, var(--dsw-alias-state-error-primary) 18%, transparent); }
.capy-dock-btn[data-tone="warn"]:hover { background: color-mix(in srgb, var(--dsw-alias-state-warn-primary) 20%, transparent); }
.capy-dock-btn[data-tone="success"]:hover { background: color-mix(in srgb, var(--dsw-alias-state-success-primary) 18%, transparent); }
.capy-dock-btn[data-tone="brand"]:hover { background: color-mix(in srgb, var(--dsw-alias-brand-primary) 16%, transparent); }
.capy-dock-btn:active { transform: scale(0.92); }
.capy-dock-btn:focus-visible { outline-offset: -1px; }
.capy-dock-btn[aria-pressed="true"] {
  background: color-mix(in srgb, var(--dsw-alias-brand-primary) 16%, transparent);
}
.capy-dock-sep {
  flex: none;
  width: 1px;
  height: 16px;
  margin: 0 2px;
  background: var(--dsw-alias-border-l1);
}
@media (hover: none) {
  .capy-overlay-dock {
    opacity: 1;
    visibility: visible;
    pointer-events: auto;
    transform: translate(-50%, 0) scale(1);
  }
}

/* Compact restore chip shown after using the floating dock's hide button. */
.capy-recall {
  position: absolute;
  right: 28px;
  bottom: 112px;
  z-index: 3;
  display: flex;
  align-items: center;
  gap: 8px;
  max-width: calc(100vw - 32px);
  padding: 6px 7px 6px 10px;
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: 999px;
  color: var(--dsw-alias-label-primary);
  background: var(--dsw-alias-bg-overlay);
  box-shadow:
    0 12px 28px -10px color-mix(in srgb, var(--dsw-alias-label-primary) 34%, transparent),
    0 2px 6px color-mix(in srgb, var(--dsw-alias-label-primary) 10%, transparent);
  font-family: inherit;
  font-size: 12.5px;
  line-height: 1.4;
  pointer-events: auto;
  animation: capy-stage-bubble-in 0.24s cubic-bezier(0.2, 0.8, 0.3, 1.15);
}
.capy-recall-mark {
  flex: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  border-radius: 50%;
  background: color-mix(in srgb, var(--dsw-alias-state-warn-primary) 16%, var(--dsw-alias-bg-layer-1));
}
.capy-recall-text {
  min-width: 0;
  color: var(--dsw-alias-label-primary);
  font-weight: 550;
  overflow-wrap: anywhere;
}
.capy-recall-btn {
  appearance: none;
  flex: none;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 30px;
  margin: 0;
  padding: 0 11px 0 9px;
  border: 1px solid color-mix(in srgb, var(--dsw-alias-brand-primary) 38%, var(--dsw-alias-border-l2));
  border-radius: 999px;
  color: var(--dsw-alias-label-primary);
  background: color-mix(in srgb, var(--dsw-alias-brand-primary) 16%, var(--dsw-alias-bg-layer-1));
  font: inherit;
  font-size: 12px;
  font-weight: 600;
  line-height: 1;
  white-space: nowrap;
  cursor: pointer;
  transition: background-color 0.16s ease, transform 0.16s ease;
}
.capy-recall-btn:hover {
  background: color-mix(in srgb, var(--dsw-alias-brand-primary) 23%, var(--dsw-alias-bg-layer-1));
}
.capy-recall-btn:active { transform: scale(0.97); }
.capy-recall-btn:focus-visible {
  outline: 2px solid var(--dsw-alias-brand-primary);
  outline-offset: 2px;
}
@media (max-width: 520px) {
  .capy-recall { right: 16px; bottom: 92px; }
}

/* ---------- Capybara artwork animation ---------- */
.capy-visual {
  position: relative;
  flex: none;
  display: block;
  width: var(--capy-size, 180px);
  height: var(--capy-size, 180px);
  line-height: 0;
  pointer-events: none;
  user-select: none;
  -webkit-user-select: none;
}
.capy-art {
  display: block;
  width: 100%;
  height: 100%;
  overflow: visible;
}
.capy-art-svg svg { display: block; width: 100%; height: 100%; }
.capy-panel-icon svg { display: block; width: 100%; height: 100%; }
.capy-visual {
  transform-origin: 50% 100%;
  will-change: transform;
}
.capy-visual[data-mode="idle"] { animation: capy-breathe 4.2s ease-in-out infinite; }
.capy-visual[data-mode="happy"] { animation: capy-hop 0.62s cubic-bezier(0.3, 0.7, 0.4, 1) infinite; }
.capy-visual[data-mode="eating"] { animation: capy-munch 0.82s ease-in-out infinite; }
.capy-visual[data-mode="bath"] { animation: capy-soak 3.8s ease-in-out infinite; }
.capy-visual[data-mode="nap"] { animation: capy-sleep 5s ease-in-out infinite; }
.capy-visual[data-mode="dragging"] { animation: capy-dangle 0.85s ease-in-out infinite alternate; }
.capy-zzz {
  position: absolute;
  top: -1%;
  right: 0;
  width: 36%;
  height: 36%;
  color: var(--dsw-alias-label-primary);
  font-family: ui-rounded, "Segoe UI", system-ui, sans-serif;
  font-size: calc(var(--capy-size, 180px) * 0.115);
  font-weight: 800;
  line-height: 1;
  pointer-events: none;
}
.capy-hero-pet .capy-zzz { color: #805940; text-shadow: 0 1px 0 rgba(255, 250, 238, 0.8); }
.capy-overlay .capy-zzz {
  text-shadow: 0 1px 4px color-mix(in srgb, var(--dsw-alias-bg-base) 78%, transparent);
}
.capy-zzz span {
  position: absolute;
  display: block;
  opacity: 0;
  animation: capy-zzz-float 2.6s ease-in-out infinite;
}
.capy-zzz span:nth-child(1) { left: 0; bottom: 12%; font-size: 0.62em; animation-delay: -0.25s; }
.capy-zzz span:nth-child(2) { left: 24%; bottom: 38%; font-size: 0.9em; animation-delay: -0.95s; }
.capy-zzz span:nth-child(3) { left: 52%; bottom: 66%; font-size: 1.24em; animation-delay: -1.65s; }

@keyframes capy-breathe {
  0%, 100% { transform: translateY(0) scale(1, 1); }
  50% { transform: translateY(-1.5px) scale(1.012, 0.992); }
}
@keyframes capy-hop {
  0%, 100% { transform: translateY(0) scale(1, 1); }
  32% { transform: translateY(-8px) scale(0.985, 1.018); }
  62% { transform: translateY(0) scale(1.018, 0.98); }
  82% { transform: translateY(-2.5px) scale(1, 1); }
}
@keyframes capy-munch {
  0%, 100% { transform: translateY(0) scale(1, 1); }
  50% { transform: translateY(-1.2px) scale(1.008, 0.996); }
}
@keyframes capy-soak {
  0%, 100% { transform: translateY(0) rotate(0deg); }
  50% { transform: translateY(-1.2px) rotate(-0.9deg); }
}
@keyframes capy-sleep {
  0%, 100% { transform: translateY(0) scale(1, 1); }
  50% { transform: translateY(-0.6px) scale(1.018, 0.986); }
}
@keyframes capy-dangle {
  from { transform: translateY(-2px) rotate(-4deg); }
  to { transform: translateY(1px) rotate(4deg); }
}
@keyframes capy-sway {
  0%, 100% { transform: rotate(-2.4deg); }
  50% { transform: rotate(2.4deg); }
}
@keyframes capy-blink {
  0%, 41%, 45%, 100% { transform: scaleY(1); }
  43% { transform: scaleY(0.08); }
}
@keyframes capy-chew {
  from { transform: scaleY(0.78) translateY(0.4px); }
  to { transform: scaleY(1.04) translateY(-0.2px); }
}
@keyframes capy-muzzle-chew {
  from { transform: translateY(0.3px) scaleY(0.985); }
  to { transform: translateY(-0.3px) scaleY(1.015); }
}
@keyframes capy-heart-float {
  0% { opacity: 0; transform: translateY(7px) scale(0.45) rotate(-8deg); }
  22% { opacity: 1; transform: translateY(-1px) scale(1.05) rotate(0deg); }
  68% { opacity: 0.86; transform: translateY(-13px) scale(1) rotate(5deg); }
  100% { opacity: 0; transform: translateY(-29px) scale(0.84) rotate(10deg); }
}
@keyframes capy-steam-rise {
  0% { opacity: 0; transform: translateY(8px) scale(0.92); }
  30% { opacity: 0.72; }
  65% { opacity: 0.44; }
  100% { opacity: 0; transform: translateY(-16px) scale(1.08); }
}
@keyframes capy-bubble-rise {
  0% { opacity: 0; transform: translateY(4px) scale(0.72); }
  24% { opacity: 0.8; }
  100% { opacity: 0; transform: translateY(-25px) scale(1.12); }
}
@keyframes capy-zzz-float {
  0% { opacity: 0; transform: translate(0, 6px) rotate(-8deg) scale(0.72); }
  30% { opacity: 1; transform: translate(3px, 0) rotate(0deg) scale(1); }
  100% { opacity: 0; transform: translate(10px, -18px) rotate(9deg) scale(1.08); }
}
@keyframes capy-bubble-in {
  from { opacity: 0; transform: translateY(5px) scale(0.95); }
  to { opacity: 1; transform: translateY(0) scale(1); }
}
@keyframes capy-stage-bubble-in {
  from { opacity: 0; transform: translateY(4px) scale(0.95); }
  to { opacity: 1; transform: translateY(0) scale(1); }
}
@keyframes capy-overlay-bubble-in {
  from { opacity: 0; transform: translateX(-50%) translateY(5px) scale(0.94); }
  to { opacity: 1; transform: translateX(-50%) translateY(0) scale(1); }
}
@keyframes capy-log-in {
  from { opacity: 0; transform: translateY(3px); }
  to { opacity: 1; transform: translateY(0); }
}

/* ---------- Responsive layout driven by the main column's own width ---------- */
@container (max-width: 820px) {
  .capy-hero { grid-template-columns: minmax(0, 1fr); }
  .capy-stage { min-height: 344px; margin: 10px 10px 0; padding: 30px 24px 22px; }
  .capy-hero-pet { --capy-size: clamp(204px, 42cqw, 272px); }
  .capy-aside { padding: 24px 26px 28px; }
}
@container (max-width: 520px) {
  .capy-container { padding-left: 16px; padding-right: 16px; }
  .capy-header { gap: 16px; margin-bottom: 20px; }
  .capy-header-actions { padding-top: 0; }
  .capy-brand { gap: 12px; }
  .capy-brand-mark { width: 46px; height: 46px; border-radius: 15px; }
  .capy-subtitle { font-size: 13px; }
  .capy-stage { min-height: 316px; margin: 8px 8px 0; padding: 26px 14px 18px; border-radius: 18px; }
  .capy-hero-pet { --capy-size: clamp(190px, 48cqw, 238px); }
  .capy-stage-tag { top: 15px; left: 15px; font-size: 11px; }
  .capy-stage-bubble { top: 15px; right: 15px; max-width: calc(100% - 30px); font-size: 12.5px; }
  .capy-aside { padding: 22px 20px 24px; }
  .capy-stats, .capy-actions { gap: 8px; }
  .capy-action { padding: 10px 12px; font-size: 13px; gap: 7px; }
  .capy-card { padding: 20px 18px; }
  .capy-location-row { flex-direction: column; align-items: flex-start; }
  .capy-name-row { flex-wrap: wrap; }
  .capy-name-row .capy-btn { width: 100%; }
  .capy-hero { border-radius: 24px; }
  .capy-lower { gap: 14px; margin-top: 14px; }
}
@container (max-width: 360px) {
  .capy-actions { grid-template-columns: minmax(0, 1fr); }
  .capy-stats { grid-template-columns: minmax(0, 1fr); }
  .capy-toggle-text { max-width: 86px; overflow: hidden; text-overflow: ellipsis; }
}

@media (prefers-reduced-motion: reduce) {
  .capy-visual *,
  .capy-stage-bubble,
  .capy-overlay-bubble,
  .capy-recall,
  .capy-log {
    animation: none !important;
  }
  .capy-heart, .capy-steam path, .capy-bubble { opacity: 0.68; }
  .capy-zzz span { opacity: 1; }
  .capy-toggle, .capy-toggle-icon, .capy-switch, .capy-switch-thumb,
  .capy-stat-fill, .capy-action, .capy-btn, .capy-input,
  .capy-overlay-pet, .capy-overlay-dock, .capy-dock-btn, .capy-recall-btn,
  .capy-slider::-webkit-slider-thumb, .capy-slider-tick, .capy-motion-reset {
    transition: none !important;
  }
}
`
