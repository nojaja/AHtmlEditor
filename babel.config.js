// Babel is only used by Jest (webpack bundles src/ without babel-loader).
module.exports = {
    presets: [
        ['@babel/preset-env', { targets: { node: 'current' } }]
    ]
};
