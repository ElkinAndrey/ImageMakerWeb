import React from "react";
import { ChangeImageSettings, ImagePictureCard, ImageTextCard } from "@/features/image";
import { ImagesSelector } from "@/entities/image";
import { Layout, Space, Typography, Row, Col, theme, Flex, Result, Button } from "antd";
import { Link, useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import { If } from "@/shared/ui";
import { PathWeb } from "@/shared/configs";

const ImageToTextPage = () => {
  const params = useParams();
  const { token } = theme.useToken();
  const image = useSelector(ImagesSelector.item(params.id));

  return (
    <Flex vertical style={{ height: "100%", position: "relative" }}>
      <If
        value={image}
        otherwise={
          <Flex align="center" justify="center" style={{ height: "100%" }}>
            <Result
              status="404"
              title="404"
              subTitle="Извините, картинка не найдена."
              extra={
                <Link to={PathWeb.images()}>
                  <Button type="primary">Перейти на главную</Button>
                </Link>
              }
            />
          </Flex>
        }
      >
        <Layout style={{ position: "absolute", inset: 0 }}>
          <Layout.Sider theme="light" width={300} style={{ padding: token.paddingSM }}>
            <Space direction="vertical" size="large" style={{ width: "100%" }}>
              <Typography.Title level={4}> Параметры изображения</Typography.Title>
              <ChangeImageSettings id={params.id} />
            </Space>
          </Layout.Sider>
          <Layout style={{ height: "100%", maxHeight: "100%" }}>
            <Layout.Content style={{ padding: token.paddingXS, height: "100%", maxHeight: "100%" }}>
              <Row gutter={[token.paddingXS, token.paddingXS]} style={{ height: "100%" }}>
                <Col md={12} style={{ height: "100%" }}>
                  <ImagePictureCard id={params.id} />
                </Col>
                <Col md={12} style={{ height: "100%" }}>
                  <ImageTextCard id={params.id} />
                </Col>
              </Row>
            </Layout.Content>
          </Layout>
        </Layout>
      </If>
    </Flex>
  );
};

export default ImageToTextPage;
