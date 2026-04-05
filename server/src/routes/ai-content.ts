export default {
  type: 'admin',
  routes: [
    {
      method: 'POST',
      path: '/generate',
      handler: 'ai-content.generate',
      config: {
        auth: false,
        policies: [],
        middlewares: []
      }
    },
    {
      method: 'GET',
      path: '/config',
      handler: 'ai-content.getConfig',
      config: {
        auth: false,
        policies: [],
        middlewares: []
      }
    },
    {
      method: 'PUT',
      path: '/settings',
      handler: 'settings.update',
      config: {
        auth: false,
        policies: [],
        middlewares: []
      }
    }
  ]
};
