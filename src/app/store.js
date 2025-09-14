import { configureStore, combineReducers } from "@reduxjs/toolkit";
import { imagesReducer } from "@/entities/image";

const rootReducer = combineReducers({
  images: imagesReducer,
});

const store = configureStore({
  reducer: rootReducer,
  middleware: (getDefaultMiddleware) => getDefaultMiddleware({ serializableCheck: false }),
});

export default store;
