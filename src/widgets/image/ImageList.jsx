import { ImageCard } from "@/entities/image";
import { PathWeb } from "@/shared/configs";
import { EditOutlined, DeleteOutlined, CopyOutlined } from "@ant-design/icons";
import { List, Space, Button, theme } from "antd";
import React from "react";
import { Link } from "react-router-dom";

const images = [
  {
    id: 1,
    title: "Горный пейзаж",
    date: "2024-01-15",
    url: "https://i.pinimg.com/originals/db/69/12/db6912335b7a94360cb073c7082d3754.jpg",
  },
  {
    id: 2,
    title: "Морское побережье",
    date: "2024-01-14",
    url: "https://i.pinimg.com/originals/db/69/12/db6912335b7a94360cb073c7082d3754.jpg",
  },
  {
    id: 3,
    title: "Лесная тропа",
    date: "2024-01-13",
    url: "https://i.pinimg.com/originals/db/69/12/db6912335b7a94360cb073c7082d3754.jpg",
  },
  {
    id: 4,
    title: "Лесная тропа",
    date: "2024-01-13",
    url: "https://i.pinimg.com/originals/db/69/12/db6912335b7a94360cb073c7082d3754.jpg",
  },
  {
    id: 5,
    title: "Лесная тропа",
    date: "2024-01-13",
    url: "https://i.pinimg.com/originals/db/69/12/db6912335b7a94360cb073c7082d3754.jpg",
  },
  {
    id: 6,
    title: "Лесная тропа",
    date: "2024-01-13",
    url: "https://i.pinimg.com/originals/db/69/12/db6912335b7a94360cb073c7082d3754.jpg",
  },
  {
    id: 7,
    title: "Лесная тропа",
    date: "2024-01-13",
    url: "https://i.pinimg.com/originals/db/69/12/db6912335b7a94360cb073c7082d3754.jpg",
  },
  {
    id: 8,
    title: "Лесная тропа",
    date: "2024-01-13",
    url: "https://i.pinimg.com/originals/db/69/12/db6912335b7a94360cb073c7082d3754.jpg",
  },
  {
    id: 9,
    title: "Лесная тропа",
    date: "2024-01-13",
    url: "https://i.pinimg.com/originals/db/69/12/db6912335b7a94360cb073c7082d3754.jpg",
  },
  {
    id: 10,
    title: "Лесная тропа",
    date: "2024-01-13",
    url: "https://i.pinimg.com/originals/db/69/12/db6912335b7a94360cb073c7082d3754.jpg",
  },
  {
    id: 11,
    title: "Лесная тропа",
    date: "2024-01-13",
    url: "https://i.pinimg.com/originals/db/69/12/db6912335b7a94360cb073c7082d3754.jpg",
  },
  {
    id: 12,
    title: "Лесная тропа",
    date: "2024-01-13",
    url: "https://i.pinimg.com/originals/db/69/12/db6912335b7a94360cb073c7082d3754.jpg",
  },
  {
    id: 13,
    title: "Лесная тропа",
    date: "2024-01-13",
    url: "https://i.pinimg.com/originals/db/69/12/db6912335b7a94360cb073c7082d3754.jpg",
  },
];

function ImageList() {
  const { token } = theme.useToken();

  return (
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
                <Button size="small" icon={<DeleteOutlined />} />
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
  );
}

export default ImageList;
