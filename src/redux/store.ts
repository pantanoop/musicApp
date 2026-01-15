import { configureStore } from '@reduxjs/toolkit';
import authenticateReducer from './authenticateSlice';
import musicReducer from "./musicSlice"


export const store = configureStore({
  reducer: {
    authenticator: authenticateReducer,
    viber:musicReducer,
  },
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch