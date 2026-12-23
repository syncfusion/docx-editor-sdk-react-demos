var webpack = require('webpack');

module.exports = {
    mode: process.env.BRANCH_NAME ? process.env.BRANCH_NAME === 'master' || process.env.BRANCH_NAME.startsWith('hotfix-') ? 'production' : 'development' : 'development',
    entry: { 'src/common/index.js': './src/common/index.js' },
    optimization: {
        splitChunks: {
            cacheGroups: {
                vendor: {
                    test: /node_modules/,
                    chunks: 'initial',
                    name: 'common',
                    priority: 10,
                    enforce: true
                }
            }
        },
        runtimeChunk: false
    },
    output: {
        filename: "bundle.js",
        path: __dirname + "/dist"
    },
    module: {
        rules: [
            {
                test: /ej2-navigations[\\/]src[\\/]tab[\\/]tab\.js$/,
                loader: require.resolve('./build-loaders/tab-nested-fix.js'),
            },
            {
                test: /src[\\/]common[\\/]index\.js$/,
                loader: require.resolve('./build-loaders/license-key.js'),
            },
            {
                test: /\.css$/,
                use: [
                    require.resolve('style-loader'),
                    {
                        loader: require.resolve('css-loader'),
                        options: {
                            importLoaders: 1,
                            url: false
                        },
                    },
                ],
            },
        ]
    },
    plugins: [
        new webpack.DefinePlugin({
            'process.env': {
                NODE_ENV: JSON.stringify('production')
            }
        })
    ]
}