import Dashboard from "../pages/Dashboard";
import Home from "../pages/Home";
import Profile from "../pages/Profile";

export const routesMap = {
  home: { title: "Home", path: "/", component: Home },
  profile: { title: "Perfil", path: "/profile", component: Profile },
  projects: { title: "Dashboard", path: "/dashboard", component: Dashboard },
};
