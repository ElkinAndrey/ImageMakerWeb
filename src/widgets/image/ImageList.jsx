import { ImageCard } from "@/entities/image";
import { RemoveImageModal } from "@/features/image";
import { PathWeb } from "@/shared/configs";
import { useChoose } from "@/shared/utils";
import { EditOutlined, DeleteOutlined, CopyOutlined } from "@ant-design/icons";
import { List, Space, Button, theme } from "antd";
import React from "react";
import { Link } from "react-router-dom";

const images = [
  {
    id: 1,
    name: "Горный пейзаж",
    date: "2024-01-15",
    url: "https://i.pinimg.com/originals/db/69/12/db6912335b7a94360cb073c7082d3754.jpg",
  },
  {
    id: 2,
    name: "Морское побережье",
    date: "2024-01-14",
    url: "https://i.pinimg.com/originals/db/69/12/db6912335b7a94360cb073c7082d3754.jpg",
  },
  {
    id: 3,
    name: "Лесная тропа",
    date: "2024-01-13",
    url: "https://i.pinimg.com/originals/db/69/12/db6912335b7a94360cb073c7082d3754.jpg",
  },
  {
    id: 4,
    name: "Лесная тропа",
    date: "2024-01-13",
    url: "https://i.pinimg.com/originals/db/69/12/db6912335b7a94360cb073c7082d3754.jpg",
  },
  {
    id: 5,
    name: "Лесная тропа",
    date: "2024-01-13",
    url: "https://i.pinimg.com/originals/db/69/12/db6912335b7a94360cb073c7082d3754.jpg",
  },
  {
    id: 6,
    name: "Лесная тропа",
    date: "2024-01-13",
    url: "https://i.pinimg.com/originals/db/69/12/db6912335b7a94360cb073c7082d3754.jpg",
  },
  {
    id: 7,
    name: "Лесная тропа",
    date: "2024-01-13",
    url: "https://i.pinimg.com/originals/db/69/12/db6912335b7a94360cb073c7082d3754.jpg",
  },
  {
    id: 8,
    name: "Лесная тропа",
    date: "2024-01-13",
    url: "https://i.pinimg.com/originals/db/69/12/db6912335b7a94360cb073c7082d3754.jpg",
  },
  {
    id: 9,
    name: "Лесная тропа",
    date: "2024-01-13",
    url: "https://i.pinimg.com/originals/db/69/12/db6912335b7a94360cb073c7082d3754.jpg",
  },
  {
    id: 10,
    name: "Лесная тропа",
    date: "2024-01-13",
    url: "https://i.pinimg.com/originals/db/69/12/db6912335b7a94360cb073c7082d3754.jpg",
  },
  {
    id: 11,
    name: "Лесная тропа",
    date: "2024-01-13",
    url: "https://i.pinimg.com/originals/db/69/12/db6912335b7a94360cb073c7082d3754.jpg",
  },
  {
    id: 12,
    name: "Лесная тропа",
    date: "2024-01-13",
    url: "https://i.pinimg.com/originals/db/69/12/db6912335b7a94360cb073c7082d3754.jpg",
  },
  {
    id: 13,
    name: "Лесная тропа",
    date: "2024-01-13",
    url: "https://i.pinimg.com/originals/db/69/12/db6912335b7a94360cb073c7082d3754.jpg",
  },
];

function ImageList() {
  const { token } = theme.useToken();
  const [openRemove, cancelRemove, itemRemove, chooseRemove] = useChoose();

  return (
    <React.Fragment>
      <RemoveImageModal item={itemRemove} open={openRemove} onCancel={cancelRemove} />
      <List
        grid={{ gutter: token.paddingXS, xs: 1, sm: 2, md: 2, lg: 3, xl: 3, xxl: 4 }}
        dataSource={images}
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
