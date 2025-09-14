import React from "react";
import { Layout } from "antd";

function PageLayout({ children }) {
  return (
    <Layout style={{ minHeight: "100vh", display: "grid", gridTemplateRows: "auto 1fr" }}>
      <Layout.Header style={{ position: "sticky", top: 0, zIndex: 100 }}></Layout.Header>
      <Layout.Content>{children}</Layout.Content>
    </Layout>
  );
}

export default PageLayout;
