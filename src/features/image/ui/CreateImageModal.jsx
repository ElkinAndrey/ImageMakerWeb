import React, { useState } from "react";
import { Modal, Button, Upload, Space, Typography, notification, Flex, Image } from "antd";
import { UploadOutlined, DeleteOutlined } from "@ant-design/icons";
import { ImagesActions } from "@/entities/image";
import { useAppDispatch } from "@/shared/libs";
import { useNavigate } from "react-router-dom";
import { PathWeb } from "@/shared/configs";

const ImageUploadModal = ({ open, onCancel }) => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const [selectedFile, setSelectedFile] = useState(null);
  const [previewImage, setPreviewImage] = useState(null);
  const [loading, setLoading] = useState(false);

  const cancel = () => {
    if (!loading) return;
    onCancel(false);
    setSelectedFile(null);
    setPreviewImage(null);
  };

  const add = async () => {
    if (!selectedFile) {
      notification.error({ message: "Пожалуйста, выберите файл для загрузки" });
      return;
    }
    setLoading(true);
    const image = await dispatch(ImagesActions.create(selectedFile));
    setLoading(false);
    if (image) {
      navigate(PathWeb.image(image.id));
      cancel();
    }
  };

  const upload = (file) => {
    const isImage = file.type.startsWith("image/");
    if (!isImage) {
      notification.error({ message: "Вы можете загружать только изображения!" });
      return Upload.LIST_IGNORE;
    }
    const reader = new FileReader();
    reader.onload = (e) => {
      setSelectedFile(file);
      setPreviewImage(e.target.result);
    };
    reader.readAsDataURL(file);
    return false;
  };

  const remove = () => {
    setSelectedFile(null);
    setPreviewImage(null);
  };

  const uploadProps = { beforeUpload: upload, showUploadList: false, accept: "image/*", maxCount: 1 };

  return (
    <Modal
      title="Добавить картинку"
      centered
      open={open}
      onCancel={cancel}
      width={{ xs: "90%", sm: "80%", md: "70%", lg: "50%", xl: "40%", xxl: "30%" }}
      footer={[
        <Button key="cancel" onClick={cancel}>
          Отмена
        </Button>,
        <Button key="submit" type="primary" onClick={add} disabled={!selectedFile} loading={loading}>
          Добавить
        </Button>,
      ]}
    >
      <Space direction="vertical" style={{ width: "100%" }} size="small">
        <Flex gap="small" justify="space-between" align="center">
          <Upload {...uploadProps}>
            <Button icon={<UploadOutlined />}>Выбрать файл</Button>
          </Upload>
          {selectedFile && (
            <Button icon={<DeleteOutlined />} onClick={remove} danger>
              Очистить
            </Button>
          )}
        </Flex>
        <Upload.Dragger {...uploadProps} disabled={previewImage}>
          {previewImage ? (
            <Image src={previewImage} alt="" style={{ maxWidth: "100%", maxHeight: "300px" }} />
          ) : (
            <Flex vertical>
              <p className="ant-upload-drag-icon">
                <UploadOutlined />
              </p>
              <p className="ant-upload-text">Нажмите или перетащите файл для загрузки</p>
              <p className="ant-upload-hint">Поддерживаются файлы изображений (JPG, PNG, GIF, etc.)</p>
            </Flex>
          )}
        </Upload.Dragger>
        {selectedFile && (
          <Flex gap="small" style={{ display: "grid", gridTemplateColumns: "auto 1fr auto" }}>
            <Typography.Text strong>Файл:</Typography.Text>
            <Typography.Text style={{ whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
              {selectedFile.name}
            </Typography.Text>
            <Typography.Text type="secondary">({(selectedFile.size / 1024).toFixed(2)} KB)</Typography.Text>
          </Flex>
        )}
      </Space>
    </Modal>
  );
};

export default ImageUploadModal;
