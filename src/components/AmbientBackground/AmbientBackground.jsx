import './AmbientBackground.css';

export default function AmbientBackground({ paused = false }) {
  return (
    <div
      className={`ambient-bg${paused ? ' is-paused' : ''}`}
      aria-hidden="true"
    >
      <div className="ambient-layer ambient-layer--primary" />
      <div className="ambient-layer ambient-layer--secondary" />
      <div className="ambient-sheen" />
    </div>
  );
}
