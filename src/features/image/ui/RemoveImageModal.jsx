import React from "react";
import { Button, Modal } from "antd";

function RemoveImageModal({ open, onCancel, item }) {
  const handler = () => {};

  return (
    <Modal
      title="Удалить картинку"
      centered
      open={open}
      onCancel={onCancel}
      width={{ xs: "90%", sm: "80%", md: "70%", lg: "60%", xl: "50%", xxl: "40%" }}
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
