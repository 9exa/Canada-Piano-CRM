import { createBrowserRouter } from "react-router";
import { MainLayout } from "./components/layouts/MainLayout.tsx";
import { Dashboard } from "./pages/Dashboard.tsx";
import { Students } from "./pages/Students.tsx";
import { StudentProfile } from "./pages/StudentProfile.tsx";
import { Teachers } from "./pages/Teachers.tsx";
import { Rooms } from "./pages/Rooms.tsx";
import { Calendar } from "./pages/Calendar.tsx";
import { Payments } from "./pages/Payments.tsx";
import { Settings } from "./pages/Settings.tsx";
import { Login } from "./pages/Login.tsx";

export const router = createBrowserRouter([
  {
    path: "/login",
    Component: Login,
  },
  {
    path: "/",
    Component: MainLayout,
    children: [
      { index: true, Component: Dashboard },
      { path: "students", Component: Students },
      { path: "students/:id", Component: StudentProfile },
      { path: "teachers", Component: Teachers },
      { path: "rooms", Component: Rooms },
      { path: "calendar", Component: Calendar },
      { path: "payments", Component: Payments },
      { path: "settings", Component: Settings },
    ],
  },
]);