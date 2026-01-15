import { useSelector } from "react-redux";
import { RootState } from "../../redux/store";
import { useState, useEffect } from "react";
import useSound from "use-sound";
import { AiFillPlayCircle, AiFillPauseCircle } from "react-icons/ai";
import { BiSkipNext, BiSkipPrevious } from "react-icons/bi";
import { IconContext } from "react-icons";

function Home() {
  // const tracks = useSelector((state: RootState) => state.viber.tracks);
  const [soundFile, setSoundFile] = useState(true);
  const [isPlaying, setIsPlaying] = useState(false);
  const trackPlaying = useSelector(
    (state: RootState) => state.viber.currentTrack
  );
  // useEffect(() => {
  //   async function importFile() {
  //     const file = await import(`/tracks/audio/${trackPlaying?.title}.mp3`);
  //     setSoundFile(file);
  //   }
  //   importFile();
  // }, [trackPlaying]);

  const title = trackPlaying?.title;
  const singerName = title?.split("–")[0];
  const trackName = title?.split("–")[1];
  console.log("from", { singerName });
  console.log("tracks", trackPlaying);
  // const [play, { pause, duration, sound }] = useSound(soundFile);
  // const [play, { pause, duration, sound }] = [false,{true,8,qala.mp3}];

  // const playingButton = () => {
  //   if (isPlaying) {
  //     pause();
  //     setIsPlaying(false);
  //   } else {
  //     play();
  //     setIsPlaying(true);
  //   }

  return (
    <div className="component">
      <h2>Playing Now</h2>
      <img className="musicCover" src={trackPlaying?.localArt} />
      <div>
        <h3 className="title">{trackName}</h3>
        <p className="subTitle">{singerName}</p>
      </div>
      <div>
        <audio
          src="tracks/audio/Arc Neon – Heat of the Night Ft. Dana Jean Phoenix.mp3"
          controls
          autoPlay
        />
        <button className="playButton">
          <IconContext.Provider value={{ size: "3em", color: "#27AE60" }}>
            {/* <BiSkipPrevious /> */}
          </IconContext.Provider>
        </button>
        {/* {!isPlaying ? (
          <button className="playButton" onClick={playingButton}>
            <IconContext.Provider value={{ size: "3em", color: "#27AE60" }}>
              <AiFillPlayCircle />
            </IconContext.Provider>
          </button>
        ) : (
          <button className="playButton" onClick={playingButton}>
            <IconContext.Provider value={{ size: "3em", color: "#27AE60" }}>
              <AiFillPauseCircle />
            </IconContext.Provider>
          </button>
        )} */}

        {/* <button className="playButton" onClick={playingButton}>
            <IconContext.Provider value={{ size: "3em", color: "#27AE60" }}>
              <AiFillPlayCircle />
            </IconContext.Provider>
          </button>
        
          <button className="playButton" onClick={playingButton}>
            <IconContext.Provider value={{ size: "3em", color: "#27AE60" }}>
              <AiFillPauseCircle />
            </IconContext.Provider>
          </button>
      
        <button className="playButton">
          <IconContext.Provider value={{ size: "3em", color: "#27AE60" }}>
            <BiSkipNext />
          </IconContext.Provider>
        </button> */}

        <button className="playButton">
          <IconContext.Provider value={{ size: "3em", color: "#27AE60" }}>
            {/* <AiFillPlayCircle /> */}
          </IconContext.Provider>
        </button>

        <button className="playButton">
          <IconContext.Provider value={{ size: "3em", color: "#27AE60" }}>
            {/* <AiFillPauseCircle /> */}
          </IconContext.Provider>
        </button>

        <button className="playButton">
          <IconContext.Provider value={{ size: "3em", color: "#27AE60" }}>
            {/* <BiSkipNext /> */}
          </IconContext.Provider>
        </button>
      </div>
    </div>
  );
}

export default Home;
