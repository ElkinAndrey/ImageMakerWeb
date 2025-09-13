import React, { useEffect, useRef, useState } from "react";
import { getTextFromImageWorker } from "@/features/imageConvert";

const ImageColorPicker = () => {
  const [text, setText] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const workerRef = useRef(null);

  useEffect(() => {
    workerRef.current = getTextFromImageWorker();

    workerRef.current.onmessage = (e) => {
      setText(e.data);
      setIsLoading(false);
    };

    workerRef.current.onerror = (error) => {
      console.error("Worker error:", error);
      setIsLoading(false);
    };

    return () => {
      if (!workerRef.current) return;
      workerRef.current.terminate();
    };
  }, []);

  const handleImageUpload = async (event) => {
    const file = event.target.files[0];
    if (!file) return;
    if (!workerRef.current) return;
    setIsLoading(true);
    workerRef.current.postMessage(file);
  };

  return (
    <div style={{ padding: "20px" }}>
      <button>123</button>
      <h2>Загрузка изображения и преобразование в цвета</h2>
      <input
        type="file"
        accept="image/*"
        onChange={handleImageUpload}
        disabled={isLoading}
        style={{ marginBottom: "20px" }}
      />
      {isLoading && <p>Загрузка и обработка изображения...</p>}
      <pre style={{ fontSize: 2 }}>{text}</pre>
    </div>
  );
};

export default ImageColorPicker;
