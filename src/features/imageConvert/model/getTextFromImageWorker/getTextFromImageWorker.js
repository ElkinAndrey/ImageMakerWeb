const getTextFromImageWorker = () => {
  return new Worker(new URL("./worker", import.meta.url));
};

export default getTextFromImageWorker;
