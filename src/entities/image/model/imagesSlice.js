import { createSlice } from "@reduxjs/toolkit";
import imagesInitialState from "../constants/imagesInitialState";

const changeImage = (oldValue = {}, newValue = {}, isFillEmpty = false) => {
  const {
    id,
    src,
    name,
    createDate,
    text,
    height,
    width,
    isInverse,
    contrast,
    loading,
    originWidth,
    originHeight,
    textSize,
  } = newValue ?? {};
  return {
    id: oldValue.id || id || "",
    src: src !== undefined || isFillEmpty ? (src ?? "") : oldValue.src,
    name: name !== undefined || isFillEmpty ? (name ?? "") : oldValue.name,
    createDate: createDate !== undefined || isFillEmpty ? (createDate ?? "") : oldValue.createDate,
    text: text !== undefined || isFillEmpty ? (text ?? "") : oldValue.text,
    height: height !== undefined || isFillEmpty ? (height ?? 0) : oldValue.height,
    width: width !== undefined || isFillEmpty ? (width ?? 0) : oldValue.width,
    isInverse: isInverse !== undefined || isFillEmpty ? (isInverse ?? false) : oldValue.isInverse,
    contrast: contrast !== undefined || isFillEmpty ? (contrast ?? 0) : oldValue.contrast,
    loading: loading !== undefined || isFillEmpty ? (loading ?? false) : oldValue.loading,
    originWidth: originWidth !== undefined || isFillEmpty ? (originWidth ?? 0) : oldValue.originWidth,
    originHeight: originHeight !== undefined || isFillEmpty ? (originHeight ?? 0) : oldValue.originHeight,
    textSize: textSize !== undefined || isFillEmpty ? (textSize ?? 3) : oldValue.textSize,
  };
};

const imagesSlice = createSlice({
  name: "images",
  initialState: imagesInitialState,
  reducers: {
    create: (state, action) => {
      const image = action?.payload;
      if (!image) return;
      state.unshift(changeImage({}, image, true));
    },
    change: (state, action) => {
      const image = action?.payload;
      if (!image) return;
      const index = state.findIndex(({ id }) => id === image.id);
      state[index] = changeImage(state[index], image);
    },
    remove: (state, action) => {
      const id = action?.payload;
      if (!id) return;
      return state.filter((item) => item.id !== id);
    },
  },
});

export const imagesActions = imagesSlice.actions;
export const imagesReducer = imagesSlice.reducer;
