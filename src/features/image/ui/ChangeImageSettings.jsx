import { Flex, Input, InputNumber, Slider, Space, Switch, Typography } from "antd";
import React, { useState } from "react";

function ChangeImageSettings() {
  const [imageName, setImageName] = useState("Пример изображения");
  const [width, setWidth] = useState(400);
  const [height, setHeight] = useState(300);
  const [contrast, setContrast] = useState(50);
  const [invertColors, setInvertColors] = useState(false);

  return (
    <Space direction="vertical" size="large">
      <Flex vertical>
        <Typography.Text strong>Название изображения</Typography.Text>
        <Input value={imageName} onChange={(e) => setImageName(e.target.value)} placeholder="Введите название" />
      </Flex>
      <Flex vertical>
        <Typography.Text strong>Размеры (px)</Typography.Text>
        <Flex vertical gap="small" align="center" style={{ display: "grid", gridTemplateColumns: "1fr auto 1fr" }}>
          <InputNumber
            style={{ width: "100%" }}
            value={width}
            onChange={(value) => setWidth(value || 100)}
            placeholder="Ширина"
            min={100}
            max={1000}
          />
          <Typography.Text>x</Typography.Text>
          <InputNumber
            style={{ width: "100%" }}
            value={height}
            onChange={(value) => setHeight(value || 100)}
            placeholder="Высота"
            min={100}
            max={1000}
          />
        </Flex>
      </Flex>
      <Flex vertical>
        <Typography.Text strong>Контрастность: {contrast}%</Typography.Text>
        <Slider value={contrast} onChange={setContrast} min={0} max={100} />
      </Flex>
      <Flex vertical>
        <Space>
          <Switch checked={invertColors} onChange={setInvertColors} />
          <Typography.Text strong>Инверсия цветов</Typography.Text>
        </Space>
      </Flex>
    </Space>
  );
}

export default ChangeImageSettings;
