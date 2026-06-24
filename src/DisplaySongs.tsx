import type { result, status } from "./types";

type props = {
  status: status;
  search_value:string;
  searchResults: result[];
};

export const DisplaySongs = ({ searchResults, status, search_value }: props) => {
  if (status === "idle" || status === "empty") {
    return <p className="status_hint">start typing to search iTunes</p>;
  }
  if (status === "searching") {
    return (
      <>
        {[1, 2, 3].map((i) => (
          <div className="skeleton_card" key={i}>
            <div className="skeleton skeleton_image" />{" "}
            {/* album art placeholder */}
            <div className="skeleton_lines">
              <div className="skeleton skeleton_line long" /> {/* track name */}
              <div className="skeleton skeleton_line short" />{" "}
              {/* artist name */}
            </div>
          </div>
        ))}
      </>
    );

  }
   if (status === "success" && searchResults.length === 0) {
    return (
      <div className="no_results">
        <div className="no_results_icon">😞</div>
        no results for "{search_value}"
      </div>
    );
  }

  return (
    <>
      {searchResults.map((track) => (
        <div className="song_card" key={track.trackId}>
          <img src={track.artworkUrl100} className="track_image" />
          <div className="right_section">
            <div className="track_name">{track.trackName}</div>
            <div className="artist_name">{track.artistName}</div>
          </div>
          <span className="genre_badge">{track.primaryGenreName}</span>
        </div>
      ))}
    </>
  );
};

