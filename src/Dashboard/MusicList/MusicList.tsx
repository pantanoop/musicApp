import React, { useEffect, useState } from "react";
import musicList from "../../tracks.json";
import { Avatar, InputAdornment, TextField } from "@mui/material";
import MessageOutlinedIcon from "@mui/icons-material/MessageOutlined";
import VideocamOutlinedIcon from "@mui/icons-material/VideocamOutlined";
import AddBoxOutlinedIcon from "@mui/icons-material/AddBoxOutlined";
import "./MusicList.css";
import { useDispatch } from "react-redux";
import { addCurrentTrack, addTracks } from "../../redux/musicSlice";

interface UserData {
  email: string;
  username?: string;
  photoURL?: string;
  lastMessage?: string;
  uid: string;
  createdAt: string;
  isOnline?: boolean;
}

interface UsersPanelProps {
  users: UserData[];
  selectedUser: UserData | null;
  setSelectedUser: (user: UserData) => void;
}

const MusicList = () =>
  // {
  //   users,
  //   selectedUser,
  //   setSelectedUser,
  // }: UsersPanelProps
  {
    const [searchTrack, setSearchTrack] = useState("");
    const dispatch = useDispatch();
    const tracks = musicList;
    const [selectedTrack, setSelectedTrack] = useState({
      id: " ",
      title: "",
      duration: 0,
      streamUrl: "",
      artworkUrl: "",
      localAudio: "",
      localArt: "",
    });

    // useEffect(() => {}, [searchTrack, filteredTracks]);

    const filteredTracks = tracks.filter((track) => {
      const value = track.title.toLowerCase();
      return value.includes(searchTrack.toLowerCase());
    });

    useEffect(() => {}, [searchTrack, filteredTracks]);
    // dispatch(addTracks(tracks));
    function handleSelectedClick(trackSelected: any) {
      setSelectedTrack(trackSelected);
      console.log(trackSelected);
      dispatch(addCurrentTrack(trackSelected));
    }

    // const filteredUsers = users.filter((user) => {
    //   const value = (user.username || user.email).toLowerCase();
    //   return value.includes(search.toLowerCase());
    // });

    return (
      <div className="tracks-panel">
        {/* <div className="logo-container">
          <img
            src="data:image/png;base64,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"
            alt="Spotify Logo"
            className="spotify-logo"
          />
        </div> */}

        <div className="top-header">
          <div className="icon-group">
            <img
              src="data:image/png;base64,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"
              alt="Spotify Logo"
              className="spotify-logo"
            />
          </div>
        </div>

        <TextField
          placeholder="What do you want to listen?"
          size="small"
          fullWidth
          sx={{ mb: 3 }}
          value={searchTrack}
          onChange={(e) => setSearchTrack(e.target.value)}
        />

        <div className="track-list">
          {filteredTracks.map((track) => (
            <div
              key={track.id}
              className={`track-card ${
                selectedTrack.id === track.id ? "selected" : ""
              }`}
              onClick={() => handleSelectedClick(track)}
            >
              <Avatar src={track.localArt} />
              <div className="track-info">
                <span className="trackname">{track.title}</span>
                <span className="status">
                  {Math.ceil(track.duration / 36000)} mins
                </span>
              </div>
            </div>
          ))}
        </div>
        {filteredTracks.length === 0 && (
          <p className="loading">No songs found</p>
        )}
      </div>
    );
  };

export default MusicList;
