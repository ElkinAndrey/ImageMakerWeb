import { imagesActions } from "./imagesSlice";
import { generateGUID } from "@/shared/utils";
import { notification } from "antd";
import getTextFromImageWorker from "./getTextFromImageWorker";

let changeSettingsTimeout = null;

class ImagesActions {
  static create = (file) => {
    return async (dispatch) => {
      return new Promise((response) => {
        if (!file) {
          notification.error({ message: "Файл не указан" });
          response();
        }
        const id = generateGUID();
        const createDate = new Date().toISOString();
        const isInverse = false;
        const contrast = 50;

        const worker = getTextFromImageWorker();
        worker.onmessage = (e) => {
          dispatch(imagesActions.change({ id, text: e.data, isInverse, contrast, loading: false }));
          worker.terminate();
          response();
        };
        worker.onerror = () => {
          notification.error({ message: "Ошибка в конвертации картинки" });
          response();
        };

        const reader = new FileReader();
        reader.onload = async (e) => {
          let image = null;
          if (!(e.target.result instanceof ArrayBuffer)) {
            const response = await fetch(e.target.result);
            const blob = await response.blob();
            const bitmap = await createImageBitmap(blob);
            worker.postMessage({ src: e.target.result, isInverse, contrast });
            const { height, width } = bitmap;
            image = {
              id,
              name: file.name,
              createDate,
              loading: true,
              src: e.target.result,
              height,
              width,
              isInverse,
              contrast,
              originWidth: width,
              originHeight: height,
              textSize: 3,
            };
            await dispatch(imagesActions.create(image));
          } else {
            notification.error({ message: "Не удалось преобразовать картинку в строку" });
            await dispatch(imagesActions.remove(id));
          }
          response(image);
        };
        reader.onerror = () => {
          notification.error({ message: "Не удалось прочитать файл" });
          response();
        };
        reader.readAsDataURL(file);
      });
    };
  };

  static changeTextSize = ({ id, textSize }) => {
    return async (dispatch) => {
      dispatch(imagesActions.change({ id, textSize }));
    };
  };

  static changeName = ({ id, name }) => {
    return async (dispatch) => {
      dispatch(imagesActions.change({ id, name }));
    };
  };

  static changeSettings = ({ id, src, height, width, isInverse, contrast }) => {
    return async (dispatch) => {
      clearTimeout(changeSettingsTimeout);
      dispatch(imagesActions.change({ id, loading: true }));
      changeSettingsTimeout = setTimeout(() => {
        const worker = getTextFromImageWorker();
        worker.onmessage = (e) => {
          dispatch(imagesActions.change({ id, text: e.data, loading: false, height, width, isInverse, contrast }));
          worker.terminate();
        };
        worker.onerror = () => {
          notification.error({ message: "Ошибка в конвертации картинки" });
        };
        worker.postMessage({ src, isInverse, contrast, height, width });
      }, 500);
    };
  };

  static remove = (id) => {
    return async (dispatch) => {
      dispatch(imagesActions.remove(id));
    };
  };
}

export default ImagesActions;
