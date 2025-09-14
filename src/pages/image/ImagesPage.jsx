import React, { useState } from "react";
import { ImageList } from "@/widgets/image";
import { PlusOutlined } from "@ant-design/icons";
import { Typography, Button, Flex, theme } from "antd";
import { CreateImageModal } from "@/features/image";

const ImagesPage = () => {
  const [open, setOpen] = useState(false);
  const { token } = theme.useToken();

  return (
    <React.Fragment>
      <CreateImageModal open={open} onCancel={() => setOpen(false)} />
      <Flex vertical gap="small" style={{ padding: token.paddingXS }}>
        <Flex gap="small" align="center">
          <Typography.Title level={2}>Картинки</Typography.Title>
          <Button size="large" icon={<PlusOutlined />} onClick={() => setOpen(true)} />
        </Flex>
        <ImageList />
      </Flex>
    </React.Fragment>
  );
};

export default ImagesPage;
