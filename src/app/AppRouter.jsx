import React from "react";
import { ImagePage, ImagesPage } from "@/pages/image";
import { Navigate, Route, Routes } from "react-router-dom";
import { PageLayout } from "@/widgets/layout";
import { PathWeb } from "@/shared/configs";

function AppRouter() {
  return (
    <PageLayout>
      <Routes>
        <Route>
          <Route path={PathWeb.images()} element={<ImagesPage />} />
          <Route path={PathWeb.image(PathWeb.id)} element={<ImagePage />} />
          <Route path="*" element={<Navigate to={PathWeb.images()} replace />} />
        </Route>
      </Routes>
    </PageLayout>
  );
}

export default AppRouter;
