import React from "react";
import { Layout, Typography, Button, Flex, theme } from "antd";
import { PlusOutlined } from "@ant-design/icons";
import { ImageList } from "@/widgets/image";

const MainPage = () => {
  const { token } = theme.useToken();

  return (
    <Layout style={{ minHeight: "100vh" }}>
      <Layout.Header style={{ position: "sticky", top: 0, zIndex: 100 }}></Layout.Header>
      <Layout.Content style={{ padding: token.paddingXS }}>
        <Flex vertical gap="small">
          <Flex gap="small" align="center">
            <Typography.Title level={2}>Картинки</Typography.Title>
            <Button size="large" icon={<PlusOutlined />} />
          </Flex>
          <ImageList />
        </Flex>
      </Layout.Content>
    </Layout>
  );
};

export default MainPage;
