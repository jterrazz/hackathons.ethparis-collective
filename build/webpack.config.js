const path = require('node:path')
const { DefinePlugin } = require('webpack')
const { VueLoaderPlugin } = require('vue-loader')
const CopyPlugin = require('copy-webpack-plugin')
const HtmlPlugin = require('html-webpack-plugin')
const MiniCssPlugin = require('mini-css-extract-plugin')
const NodePolyfillPlugin = require('node-polyfill-webpack-plugin')

module.exports = (_, { mode }) => {
  const production = mode === 'production'
  const css = [
    production ? MiniCssPlugin.loader : 'vue-style-loader',
    { loader: 'css-loader', options: { esModule: false } },
    'postcss-loader'
  ]
  const plugins = [
    new VueLoaderPlugin(),
    new DefinePlugin({
      __VUE_OPTIONS_API__: true,
      __VUE_PROD_DEVTOOLS__: false,
      __VUE_PROD_HYDRATION_MISMATCH_DETAILS__: false
    }),
    new NodePolyfillPlugin(),
    new HtmlPlugin({ template: './index.html' }),
    new CopyPlugin({ patterns: [{ from: 'static', to: 'static', noErrorOnMissing: true }] })
  ]
  if (production) plugins.push(new MiniCssPlugin({ filename: 'static/[name].[contenthash:8].css' }))
  if (process.env.npm_config_report) {
    const { BundleAnalyzerPlugin } = require('webpack-bundle-analyzer')
    plugins.push(new BundleAnalyzerPlugin())
  }
  return {
    mode,
    entry: { app: './src/main.js' },
    output: {
      path: path.resolve(__dirname, '../dist'),
      clean: true,
      filename: 'static/[name].[contenthash:8].js',
      assetModuleFilename: 'static/[name].[contenthash:8][ext]',
      publicPath: '/'
    },
    devServer: { host: '127.0.0.1', port: 3001, historyApiFallback: true },
    resolve: {
      extensions: ['.js', '.vue', '.json'],
      alias: {
        '@': path.resolve(__dirname, '../src'),
        'truffle-contract$': require.resolve('truffle-contract/browser-dist/truffle-contract.min.js')
      }
    },
    module: {
      rules: [
        // The Buffer polyfill injected into this ESM file points to a directory.
        { test: /[\\/]@vue[\\/]devtools-shared[\\/]dist[\\/]index\.js$/, resolve: { fullySpecified: false } },
        { test: /\.vue$/, use: 'vue-loader' },
        { test: /\.css$/, use: css },
        { test: /\.s[ac]ss$/, use: [...css, 'sass-loader'] },
        { test: /\.(png|jpe?g|gif|svg|mp4|webm|ogg|mp3|wav|flac|aac|woff2?|eot|ttf|otf)$/i, type: 'asset' }
      ]
    },
    plugins
  }
}
