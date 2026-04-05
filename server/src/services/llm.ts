import axios from 'axios';

export interface LLMConfig {
  apiKey: string;
  baseUrl: string;
  model: string;
}

export interface GenerateContentPayload {
  collection: string;
  fields: Record<string, any>;
  prompt?: string;
}

export default {
  getConfig(): LLMConfig {
    return {
      apiKey: process.env.LLM_CONTENT_API_KEY || '',
      baseUrl: process.env.LLM_CONTENT_BASE_URL || 'https://api.openai.com/v1',
      model: process.env.LLM_CONTENT_MODEL || 'gpt-3.5-turbo'
    };
  },

  async generateContent(payload: GenerateContentPayload) {
    const config = this.getConfig();

    if (!config.apiKey) {
      throw new Error('LLM API key not configured');
    }

    const prompt = this.buildPrompt(payload);

    try {
      const response = await axios.post(
        `${config.baseUrl}/chat/completions`,
        {
          model: config.model,
          messages: [{ role: 'user', content: prompt }],
          temperature: 0.7,
          max_tokens: 2000
        },
        {
          headers: {
            'Authorization': `Bearer ${config.apiKey}`,
            'Content-Type': 'application/json'
          },
          timeout: 30000
        }
      );

      return this.parseResponse(response.data.choices[0].message.content);
    } catch (error: any) {
      throw new Error(`LLM API Error: ${error.message}`);
    }
  },

  buildPrompt(payload: GenerateContentPayload): string {
    const { collection, fields, prompt } = payload;

    const defaultPrompt = `Generate SEO-optimized content for a ${collection} with the following context:

Current data: ${JSON.stringify(fields, null, 2)}

Please generate:
1. An engaging title
2. A comprehensive description
3. SEO meta title (60 chars max)
4. SEO meta description (160 chars max)
5. Relevant tags/keywords

Respond with valid JSON only.`;

    return prompt || defaultPrompt;
  },

  parseResponse(response: string): Record<string, any> {
    try {
      return JSON.parse(response);
    } catch {
      // Fallback parsing for non-JSON responses
      return {
        title: response.split('\n')[0]?.replace(/^#+\s*/, '') || 'Generated Content',
        description: response,
        seoTitle: '',
        seoDescription: '',
        tags: []
      };
    }
  }
};
