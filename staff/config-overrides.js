module.exports = function override(config, env) {
  // Add any webpack config overrides here
  config.devServer = {
    ...config.devServer,
    setupMiddlewares: (middlewares, devServer) => {
      if (!devServer) {
        throw new Error('webpack-dev-server is not defined');
      }
      
      // Your custom middleware setup can go here
      
      return middlewares;
    }
  };
  return config;
};