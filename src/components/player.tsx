import PlaybackArrow from "./icons/playback-arrow";
import PlaybackBar from "./icons/playback-bar";
import PlaybackState from "./icons/playback-state";
import "./player.css";
import album_img from "../assets/album.jpg"

export default function Player() {
  return (
    <div className="player-container">
      <div className="content-container">
        <img
          className="player-img"
          src={album_img}
        />
        <div className="right-container">
          <div className="text-container">
            <h1 className="player-text player-title">Wall</h1>
            <h1 className="player-text player-album">
              Can We Hang Out Sometime
            </h1>
            <h1 className="player-text player-artist">Goodkid</h1>
          </div>
          <div className="playback-container">
            <PlaybackArrow direction="left" />
            <PlaybackState />
            <PlaybackArrow direction="right" />
          </div>
        </div>
      </div>
      <PlaybackBar progress={10} />
    </div>
  );
}
