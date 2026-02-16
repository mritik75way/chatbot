import { RouterProvider } from "react-router";
import { router } from "./router";
import ErrorBoundary from "./shared/ErrorBoundary";

export default function App() {
  return (
    <ErrorBoundary>
      <RouterProvider router={router} />
    </ErrorBoundary>
  );
}
