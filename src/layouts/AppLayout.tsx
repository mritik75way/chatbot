import { Outlet } from "react-router";

export default function AppLayout() {
  return (
    <div className="h-screen p-6">
      <Outlet />
    </div>
  );
}
