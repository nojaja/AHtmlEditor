const path = require('path')
const src = __dirname + "/src"
const dist = __dirname + "/docs"
const webpack = require('webpack')
const MonacoWebpackPlugin = require('monaco-editor-webpack-plugin')
const HtmlWebpackPlugin = require('html-webpack-plugin')
const CopyFilePlugin = require('copy-webpack-plugin')

module.exports = {
  mode: process.env.NODE_ENV === 'production' ? 'development' : 'production',
  devtool: 'source-map',
  devServer: {
    allowedHosts: 'all',
    static: dist,
    // webpack-dev-server 5+ removed WriteFilePlugin support; write the build to docs/ like before
    devMiddleware: {
      writeToDisk: true
    }
  },
  context: src,
  entry: {
    main: './js/index.js',
  },
  output: {
    filename: './js/bundle.js',
    sourceMapFilename: './map/[id].[chunkhash].js.map',
    chunkFilename: './chunk/[id].[chunkhash].js',
    assetModuleFilename: '[contenthash][ext]',
    path: dist,
    publicPath: "",
    // docs/ only holds build output; remove chunks left over from earlier builds
    clean: true
  },
  module: {
    rules: [{
      test: /\.css$/,
      use: ['style-loader', 'css-loader']
    }, {
      test: /\.ttf$/,
      type: 'asset/resource'
    }]
  },
  plugins: [
    new MonacoWebpackPlugin({
    // https://github.com/Microsoft/monaco-editor-webpack-plugin#options
    // Include a subset of languages support
    // Some language extensions like typescript are so huge that may impact build performance
    // Languages are loaded on demand at runtime
    languages: ['javascript', 'css', 'html', 'typescript']
    }),
    new HtmlWebpackPlugin({
      template: "./html/index.html",
      // keep the bundle at the end of <body> after the CDN scripts, as in html-webpack-plugin 4
      inject: 'body',
      scriptLoading: 'blocking'
    }),
    new CopyFilePlugin({
      patterns: [
        {
          from: 'css/*.css',
          to: dist,
          // copy as is: webpack 5 would otherwise minify these files
          info: { minimized: true }
        },
        {
          from: 'html/blank.html',
          to: dist,
          // copy as is: webpack 5 would otherwise minify these files
          info: { minimized: true }
        },
        {
          from: 'sample/*.html',
          to: dist,
          // copy as is: webpack 5 would otherwise minify these files
          info: { minimized: true }
        }
      ]
    })
  ]
}
