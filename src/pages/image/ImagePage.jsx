import React, { useState, useMemo } from "react";
import { Layout, InputNumber, Button, Card, Space, Typography, Row, Col, theme, Flex, Image } from "antd";
import { CopyOutlined } from "@ant-design/icons";
import { ChangeImageSettings } from "@/features/image";

const { Sider, Content } = Layout;
const { Title } = Typography;

const ImageToTextPage = () => {
  const { token } = theme.useToken();
  const [textSize, setTextSize] = useState(3);

  const generateAsciiArt = useMemo(() => {
    const characters = ["@", "#", "8", "&", "o", ":", "*", ".", " "];
    let ascii = "";

    for (let y = 0; y < Math.floor(100); y++) {
      for (let x = 0; x < Math.floor(100); x++) {
        const randomChar = characters[Math.floor(Math.random() * characters.length)];
        ascii += randomChar;
      }
      ascii += "\n";
    }

    return ascii;
  }, []);

  return (
    <Flex vertical style={{ height: "100%", position: "relative" }}>
      <Layout style={{ position: "absolute", inset: 0 }}>
        <Sider theme="light" width={300} style={{ padding: token.paddingSM }}>
          <Flex vertical justify="space-between" style={{ height: "100%" }}>
            <Space direction="vertical" size="large">
              <Title level={4}> Параметры изображения</Title>
              <ChangeImageSettings />
            </Space>
            <Button block size="large" type="primary">
              Сохранить
            </Button>
          </Flex>
        </Sider>
        <Layout style={{ height: "100%", maxHeight: "100%" }}>
          <Content style={{ padding: token.paddingXS, backgroundColor: "#f5f5f5", height: "100%", maxHeight: "100%" }}>
            <Row gutter={[token.paddingXS, token.paddingXS]} style={{ height: "100%" }}>
              <Col md={12}>
                <Card
                  title="Изображение"
                  style={{ height: "100%", maxHeight: "100%", overflow: "hidden" }}
                  size="small"
                >
                  <Image
                    src="https://i.pinimg.com/originals/db/69/12/db6912335b7a94360cb073c7082d3754.jpg"
                    alt=""
                    preview={{ src: "https://i.pinimg.com/originals/db/69/12/db6912335b7a94360cb073c7082d3754.jpg" }}
                  />
                </Card>
              </Col>
              <Col md={12} style={{ height: "100%", boxSizing: "border-box" }}>
                <Card
                  size="small"
                  title="Текстовое представление"
                  style={{ height: "100%", display: "grid", gridTemplateRows: "auto 1fr" }}
                  styles={{ body: { overflow: "hidden" } }}
                  extra={
                    <Space>
                      <InputNumber
                        value={textSize}
                        onChange={(value) => setTextSize(value || 12)}
                        min={1}
                        max={48}
                        placeholder="Размер текста"
                      />
                      <Button type="primary" icon={<CopyOutlined />}>
                        Копировать
                      </Button>
                    </Space>
                  }
                >
                  <div
                    style={{
                      overflow: "auto",
                      fontFamily: "monospace",
                      fontSize: textSize,
                      whiteSpace: "pre",
                      height: "100%",
                    }}
                  >
                    {generateAsciiArt}
                  </div>
                </Card>
              </Col>
            </Row>
          </Content>
        </Layout>
      </Layout>
    </Flex>
  );
};

export default ImageToTextPage;
