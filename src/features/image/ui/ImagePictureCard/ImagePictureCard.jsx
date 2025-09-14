import React from "react";
import classes from "./ImagePictureCard.module.css";
import { Card, Flex, Image } from "antd";
import { ImagesSelector } from "@/entities/image";
import { useSelector } from "react-redux";

function ImagePictureCard({ id }) {
  const image = useSelector(ImagesSelector.item(id));

  return (
    <Card
      title="Изображение"
      style={{ height: "100%", display: "grid", gridTemplateRows: "auto 1fr" }}
      styles={{ body: { overflow: "hidden" } }}
      size="small"
    >
      <Flex vertical align="center" style={{ height: "100%" }}>
        <Image
          src={image?.src ?? ""}
          alt=""
          rootClassName={classes.image}
          style={{ maxHeight: "100%" }}
          preview={{ src: image?.src ?? "" }}
        />
      </Flex>
    </Card>
  );
}

export default ImagePictureCard;
