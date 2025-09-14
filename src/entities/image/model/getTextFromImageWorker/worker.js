import ConvertImage from "../ConvertImage";

self.onmessage = async function (e) {
  const { src = null, isInverse, contrast, height, width } = e.data;
  try {
    const convertImage = new ConvertImage(src);
    if (contrast !== undefined) convertImage.contrast = contrast;
    if (isInverse !== undefined) convertImage.isInverse = isInverse;
    if (height !== undefined) convertImage.height = height;
    if (width !== undefined) convertImage.width = width;
    const text = await convertImage.getValue();
    self.postMessage(text);
  } catch (error) {
    self.postMessage({ error });
  }
};
