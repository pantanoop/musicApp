import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export type track = {
      id: string;
      title: string;
      duration: number;
      streamUrl: string;
      artworkUrl: string;
      localAudio: string;
      localArt: string;
};

export type musicState = {
    tracks: track[];
  currentTrack: track | null;
};

const initialState: musicState = {
    tracks:[] ,
  currentTrack: null,
};

const musicSlice = createSlice({
  name: "music",
  initialState,
  reducers: {
    addTracks: (state,action:any) =>{
        const newTrack:any = action.payload;
        state.tracks.push(newTrack);
    },
    addCurrentTrack: (state, action: PayloadAction<track>) => {
        // console.log(action.payload)
      state.currentTrack = action.payload;
    },
    removeCurrentTrack: (state) => {
      state.currentTrack = null;
    },
  },
});

export const { addCurrentTrack, removeCurrentTrack,addTracks} = musicSlice.actions;

export default musicSlice.reducer;