import contentAPIRoutes from "./content-api";
import adminAPIRoutes from "./admin";
import aiContentRoutes from "./ai-content";

const routes = {
  "content-api": contentAPIRoutes,
  admin: adminAPIRoutes,
  'ai-content': aiContentRoutes,
};

export default routes;