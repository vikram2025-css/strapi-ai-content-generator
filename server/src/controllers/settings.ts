import { Context } from 'koa';

export default {
  async update(ctx: Context) {
    try {
      const { settings } = ctx.request.body;

      // Store settings in plugin configuration
      // This is a simplified implementation - you might want to use a database or file storage
      strapi.plugin('strapi-ai-content-generator').config('settings', settings);

      ctx.send({
        data: { success: true },
        meta: {
          timestamp: new Date().toISOString()
        }
      });
    } catch (error: any) {
      ctx.status = 500;
      ctx.send({
        error: {
          status: 500,
          name: 'SettingsError',
          message: error.message,
          details: error.details || null
        }
      });
    }
  }
};
