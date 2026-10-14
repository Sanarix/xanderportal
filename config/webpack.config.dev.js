process.env.NODE_ENV = 'development';

const { merge } = require('webpack-merge');
const ignoredFiles = require('react-dev-utils/ignoredFiles');
const BrowserSyncPlugin = require('browser-sync-webpack-plugin');
const BaseConfig = require('./webpack.config');
const { dist, publicUrlOrPath, src } = require('./constants');

function rewriteSessionCookie(proxyRes) {
  const cookies = proxyRes.headers['set-cookie'];
  if (!cookies) {
    return;
  }
  // The API marks the cookie Secure + SameSite=None for cross-site production.
  // The dev server is HTTP, so the browser would drop that cookie.
  proxyRes.headers['set-cookie'] = cookies.map((cookie) =>
    cookie.replace(/;\s*secure/gi, '').replace(/;\s*samesite=none/gi, '; SameSite=Lax')
  );
}

if (!process.env.APP_SERVER_URL) {
  throw new Error('APP_SERVER_URL is not set. Add it to .env.development');
}
if (!process.env.API_PROXY_TARGET) {
  throw new Error('API_PROXY_TARGET is not set. Add it to .env');
}

const devWebpackConfig = merge(BaseConfig, {
  // DEV config
  mode: 'development',
  devtool: 'cheap-module-source-map',
  bail: false,
  output: {
    pathinfo: true,
  },
  devServer: {
    open: false,
    hot: true,
    compress: true,
    static: {
      directory: dist,
      publicPath: [publicUrlOrPath],
      watch: {
        ignored: ignoredFiles(src),
      },
    },
    devMiddleware: {
      publicPath: publicUrlOrPath.slice(0, -1),
    },
    port: 8080,
    historyApiFallback: {
      disableDotRule: true,
      index: publicUrlOrPath,
    },
    client: {
      progress: true,
      overlay: {
        errors: true,
        warnings: false,
      },
    },
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': '*',
      'Access-Control-Allow-Headers': '*',
    },
    proxy: [
      {
        context: [process.env.APP_SERVER_URL],
        target: process.env.API_PROXY_TARGET,
        changeOrigin: true,
        pathRewrite: { [`^${process.env.APP_SERVER_URL}`]: '' },
        onProxyRes: rewriteSessionCookie,
      },
    ],
  },
  plugins: [
    new BrowserSyncPlugin(
      {
        host: 'localhost',
        port: 3000,
        proxy: 'http://localhost:8080/',
        notify: false,
        https: false,
      },
      {
        reload: false,
      }
    ),
  ],
});

module.exports = new Promise((resolve) => {
  resolve(devWebpackConfig);
});
