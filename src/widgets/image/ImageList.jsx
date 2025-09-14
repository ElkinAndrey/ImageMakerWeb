import { ImageCard, ImagesSelector } from "@/entities/image";
import { RemoveImageModal } from "@/features/image";
import { PathWeb } from "@/shared/configs";
import { useChoose } from "@/shared/utils";
import { EditOutlined, DeleteOutlined, CopyOutlined } from "@ant-design/icons";
import { List, Space, Button, theme, Empty } from "antd";
import React from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

function ImageList() {
  const { token } = theme.useToken();
  const [openRemove, cancelRemove, itemRemove, chooseRemove] = useChoose();
  const images = useSelector(ImagesSelector.items());

  return (
    <React.Fragment>
      <RemoveImageModal item={itemRemove} open={openRemove} onCancel={cancelRemove} />
      <List
        grid={{ gutter: token.paddingXS, xs: 1, sm: 2, md: 2, lg: 3, xl: 3, xxl: 4 }}
        dataSource={images}
        locale={{ emptyText: <Empty description="Список картинок пуст" /> }}
        renderItem={(item) => (
          <List.Item>
            <ImageCard
              item={item}
              extra={
                <Space>
                  <Link to={PathWeb.image(item.id)}>
                    <Button size="small" icon={<EditOutlined />} />
                  </Link>
                  <Button size="small" icon={<DeleteOutlined />} onClick={() => chooseRemove(item)} />
                </Space>
              }
            >
              <Button type="primary" icon={<CopyOutlined />} size="large">
                Копировать
              </Button>
            </ImageCard>
          </List.Item>
        )}
      />
    </React.Fragment>
  );
}

export default ImageList;
