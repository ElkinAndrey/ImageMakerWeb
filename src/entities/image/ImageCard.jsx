import { Card, Flex, Typography, Space, Image } from "antd";
import React from "react";

function ImageCard({ item, extra = null, children = null }) {
  return (
    <Card
      size="small"
      cover={
        <div style={{ height: "200px", overflow: "hidden" }}>
          <Image
            src={item.url}
            alt={item.title}
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
            preview={{ src: item.url }}
          />
        </div>
      }
    >
      <Flex vertical gap="small">
        <Flex align="center" justify="space-between">
          <Flex vertical>
            <Typography.Text strong>{item.title}</Typography.Text>
            <Typography.Text type="secondary">{item.date}</Typography.Text>
          </Flex>
          <Space>{extra}</Space>
        </Flex>
        {children}
      </Flex>
    </Card>
  );
}

export default ImageCard;
