import { Context } from 'koa';
import llmService from '../services/llm';

export default {
  async generate(ctx: Context) {
    try {
      const { collection, fields, prompt } = ctx.request.body;

      // Validation
      if (!collection || typeof collection !== 'string') {
        return ctx.badRequest('Collection name is required');
      }

      if (!fields || typeof fields !== 'object') {
        return ctx.badRequest('Fields object is required');
      }

      // Check permissions
      if (!ctx.state.user || !ctx.state.user.id) {
        return ctx.unauthorized('Authentication required');
      }

      const result = await llmService.generateContent({
        collection,
        fields,
        prompt
      });

      ctx.send({
        data: result,
        meta: {
          timestamp: new Date().toISOString()
        }
      });
    } catch (error: any) {
      ctx.status = 500;
      ctx.send({
        error: {
          status: 500,
          name: 'GenerationError',
          message: error.message,
          details: error.details || null
        }
      });
    }
  },

  async getConfig(ctx: Context) {
    try {
      const config = llmService.getConfig();
      
      // Don't expose the actual API key
      ctx.send({
        data: {
          hasApiKey: !!config.apiKey,
          baseUrl: config.baseUrl,
          model: config.model
        }
      });
    } catch (error) {
      ctx.badRequest('Failed to get configuration');
    }
  }
};
