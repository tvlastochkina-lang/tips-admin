const {createProxyMiddleware} = require('http-proxy-middleware')

module.exports = function(app) {
  app.use(
    '/api',
    createProxyMiddleware({
      target: 'http://api-stage.for-tip.com',
    })
  )
  console.log('create proxy middleware')
}
