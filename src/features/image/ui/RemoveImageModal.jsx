import React from "react";
import { Button, Modal } from "antd";
import { useAppDispatch } from "@/shared/libs";
import { ImagesActions } from "@/entities/image";

function RemoveImageModal({ open, onCancel, item }) {
  const dispatch = useAppDispatch();

  const handler = async () => {
    await dispatch(ImagesActions.remove(item.id));
    onCancel();
  };

  return (
    <Modal
      title="Удалить картинку"
      centered
      open={open}
      onCancel={onCancel}
      width={{ xs: "90%", sm: "80%", md: "70%", lg: "50%", xl: "40%", xxl: "30%" }}
      footer={[
        <Button key="back" onClick={onCancel}>
          Закрыть
        </Button>,
        <Button key="submit" type="primary" onClick={handler}>
          Удалить
        </Button>,
      ]}
    >
      {`Вы точно хотите удалить картинку "${item?.name ?? ""}"`}
    </Modal>
  );
}

export default RemoveImageModal;
