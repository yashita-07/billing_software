const webpack = require("webpack");

module.exports = function override(config) {
    config.resolve.fallback = {
        ...config.resolve.fallback,
        process: require.resolve("process/browser.js"), // 👈 extension added
        buffer: require.resolve("buffer/"),
        stream: require.resolve("stream-browserify"),
        crypto: require.resolve("crypto-browserify"),
        util: require.resolve("util/"),
        path: require.resolve("path-browserify"),
        url: require.resolve("url/"),
        zlib: require.resolve("browserify-zlib"),
        querystring: require.resolve("querystring-es3"),
        assert: require.resolve("assert/"),
        http: require.resolve("stream-http"),
        vm: require.resolve("vm-browserify"),
        fs: false,
        net: false,
        async_hooks: false
    };

    config.plugins.push(
        new webpack.ProvidePlugin({
            process: "process/browser.js", // 👈 extension added
            Buffer: ["buffer", "Buffer"]
        })
    );

    return config;
};
