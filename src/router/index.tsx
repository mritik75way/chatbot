import { createBrowserRouter } from "react-router";
import AppLayout from "../layouts/AppLayout";
import ChatPage from "../features/chat/pages/ChatPage";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout />,
    children: [{ index: true, element: <ChatPage /> }],
  },
]);
