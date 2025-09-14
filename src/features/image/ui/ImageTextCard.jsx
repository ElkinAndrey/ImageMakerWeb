import React from "react";
import { Card, Space, InputNumber, Button, Flex, Spin } from "antd";
import { CopyOutlined } from "@ant-design/icons";
import { If } from "@/shared/ui";
import { ImagesActions, ImagesSelector } from "@/entities/image";
import { useAppDispatch } from "@/shared/libs";
import { useSelector } from "react-redux";

function ImageTextCard({ id }) {
  const dispatch = useAppDispatch();
  const image = useSelector(ImagesSelector.item(id));
  const setTextSize = (value) => dispatch(ImagesActions.changeTextSize({ id, textSize: value }));

  return (
    <Card
      size="small"
      title="Текстовое представление"
      style={{ height: "100%", display: "grid", gridTemplateRows: "auto 1fr" }}
      styles={{ body: { overflow: "hidden" } }}
      extra={
        <Space>
          <InputNumber
            value={image?.textSize ?? 3}
            onChange={setTextSize}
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
          fontSize: image?.textSize ?? 3,
          whiteSpace: "pre",
          height: "100%",
          textAlign: "center",
        }}
      >
        <If
          value={!image?.loading}
          otherwise={
            <Flex vertical justify="center" style={{ height: "100%" }}>
              <Spin size="large" />
            </Flex>
          }
        >
          {image?.text ?? ""}
        </If>
      </div>
    </Card>
  );
}

export default ImageTextCard;
