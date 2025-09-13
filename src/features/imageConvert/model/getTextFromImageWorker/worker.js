import ConvertImage from "../ConvertImage";

self.onmessage = async function (e) {
  const file = e.data;
  try {
    const convertImage = new ConvertImage(file);
    const text = await convertImage.getValue();
    self.postMessage(text);
  } catch (error) {
    self.postMessage({ error });
  }
};
