import React from "react";
import classes from "./ImageCard.module.css";
import { Card, Flex, Typography, Space, Image, Spin } from "antd";

function ImageCard({ item, extra = null, children = null }) {
  return (
    <Spin spinning={item.loading}>
      <Card
        size="small"
        cover={
          <Flex align="center" style={{ height: "200px", overflow: "hidden" }}>
            <Image
              src={item.src}
              alt={item.name}
              rootClassName={classes.image}
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
              preview={{ src: item.src }}
            />
          </Flex>
        }
      >
        <Flex vertical gap="small">
          <Flex align="center" justify="space-between" gap="small">
            <Flex vertical style={{ display: "grid" }}>
              <Typography.Text strong style={{ whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                {item.name}
              </Typography.Text>
              <Typography.Text type="secondary">{item.createDate}</Typography.Text>
            </Flex>
            <Space>{extra}</Space>
          </Flex>
          {children}
        </Flex>
      </Card>
    </Spin>
  );
}

export default ImageCard;
