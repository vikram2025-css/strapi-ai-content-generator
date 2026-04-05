import type { Core } from "@strapi/strapi";

const register = ({ strapi }: { strapi: Core.Strapi }) => {
  // Plugin registration complete
  strapi.log.info('Strapi AI Content Generator plugin registered');
};

export default register;