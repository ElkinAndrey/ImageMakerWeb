import React from "react";
import { ImageList } from "@/widgets/image";
import { PlusOutlined } from "@ant-design/icons";
import { Typography, Button, Flex, theme } from "antd";

const ImagesPage = () => {
  const { token } = theme.useToken();

  return (
    <Flex vertical gap="small" style={{ padding: token.paddingXS }}>
      <Flex gap="small" align="center">
        <Typography.Title level={2}>Картинки</Typography.Title>
        <Button size="large" icon={<PlusOutlined />} />
      </Flex>
      <ImageList />
    </Flex>
  );
};

export default ImagesPage;
