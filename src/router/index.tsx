import { createBrowserRouter } from "react-router";
import AppLayout from "../layouts/AppLayout";
import ChatPage from "../features/chat/pages/ChatPage";
import ErrorBoundary from "antd/es/alert/ErrorBoundary";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout />,
    errorElement: <ErrorBoundary />,
    children: [{ index: true, element: <ChatPage /> }],
  },
]);
