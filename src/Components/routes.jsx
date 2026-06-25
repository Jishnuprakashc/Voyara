import Home from "../Pages/Home";
import Plan from "../Pages/Plan";
import Navigate from "../Pages/Navigate";
import Safety from "../Pages/Safety";
import VoyaraAI from "../Pages/VoyaraAI";
import Notification from "../Pages/Notification";

const routes = [
  { path: "/", label: "Home", element: <Home /> },
  { path: "/plan", label: "Plan", element: <Plan /> },
  { path: "/navigate", label: "Navigate", element: <Navigate /> },
  { path: "/safety", label: "Safety", element: <Safety /> },
  { path: "/voyara-ai", label: "Voyara AI", element: <VoyaraAI /> },
  { path: "/notifications", label:"Notification", element :<Notification/> }
];

export default routes;