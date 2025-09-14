import React, { useEffect, useState } from "react";
import { Button, Checkbox, Flex, Input, InputNumber, Slider, Space, Switch, Typography } from "antd";
import { ImagesSelector, ImagesActions } from "@/entities/image";
import { useAppDispatch } from "@/shared/libs";
import { useSelector } from "react-redux";

function ChangeImageSettings({ id }) {
  const dispatch = useAppDispatch();
  const image = useSelector(ImagesSelector.item(id));
  const [settings, setSettings] = useState(null);
  const [proportional, setProportional] = useState(null);

  useEffect(() => {
    setSettings({ ...image });
  }, [image.name, image.width, image.height, image.contrast, image.isInverse]);

  const set = (value) => {
    setSettings(value);
    dispatch(ImagesActions.changeSettings({ ...value }));
  };
  const setName = (value) => {
    setSettings({ ...settings, name: value });
    dispatch(ImagesActions.changeName({ ...settings, name: value }));
  };
  const setWidth = (value) => {
    const height = proportional ? Math.round(value > 0 ? value * proportional : 0) : settings.height;
    set({ ...settings, width: value, height });
  };
  const setHeight = (value) => {
    const width = proportional ? Math.round(value > 0 ? value / proportional : 0) : settings.width;
    set({ ...settings, height: value, width });
  };
  const setContrast = (value) => set({ ...settings, contrast: value });
  const setInvertColors = (value) => set({ ...settings, isInverse: value });
  const resetSize = () => set({ ...settings, width: settings.originWidth, height: settings.originHeight });

  if (!image)
    return (
      <Flex vertical align="center" style={{ width: "100%" }}>
        <Typography.Text type="danger">Картинка не найдена</Typography.Text>
      </Flex>
    );

  return (
    <Space direction="vertical" size="large">
      <Flex vertical gap="small">
        <Typography.Text strong>Название изображения</Typography.Text>
        <Input value={settings?.name ?? ""} onChange={(e) => setName(e.target.value)} placeholder="Введите название" />
      </Flex>
      <Flex vertical gap="small">
        <Flex justify="space-between" align="center">
          <Typography.Text strong>Размеры</Typography.Text>
          <Button size="small" onClick={resetSize}>
            Сбросить
          </Button>
        </Flex>
        <Flex vertical gap="small" align="center" style={{ display: "grid", gridTemplateColumns: "1fr auto 1fr" }}>
          <InputNumber
            style={{ width: "100%" }}
            value={settings?.width ?? 0}
            onChange={(value) => setWidth(value ?? 0)}
            placeholder="Ширина"
            min={0}
          />
          <Typography.Text>x</Typography.Text>
          <InputNumber
            style={{ width: "100%" }}
            value={settings?.height ?? 0}
            onChange={(value) => setHeight(value ?? 0)}
            placeholder="Высота"
            min={0}
          />
        </Flex>
        <Checkbox
          checked={!!proportional}
          disabled={settings?.width <= 0 || settings?.height <= 0}
          onChange={(e) => {
            if (e.target.checked) setProportional(settings.height / settings.width);
            else setProportional(null);
          }}
        >
          Пропорциональное изменение
        </Checkbox>
      </Flex>
      <Flex vertical gap="small">
        <Typography.Text strong>Контрастность: {settings?.contrast ?? 50}%</Typography.Text>
        <Slider value={settings?.contrast ?? 50} onChange={setContrast} min={0} max={100} />
      </Flex>
      <Flex vertical gap="small">
        <Space>
          <Switch checked={settings?.isInverse ?? false} onChange={setInvertColors} />
          <Typography.Text strong>Инверсия цветов</Typography.Text>
        </Space>
      </Flex>
    </Space>
  );
}

export default ChangeImageSettings;
