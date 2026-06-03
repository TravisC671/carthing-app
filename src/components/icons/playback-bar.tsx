import "../components.css";

export default function PlaybackBar({ progress }: { progress: number }) {
  return (
    <div className="playback-bar-bg">
      <div style={{ width: `${progress}%` }} className="playback-bar"></div>
    </div>
  );
}
