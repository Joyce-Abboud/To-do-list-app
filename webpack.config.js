import path from "node:path";
import HtmlWebpackPlugin from "html-webpack-plugin";

import CopyPlugin from "copy-webpack-plugin";

export default {
    mode: "development",
    entry: "./src/index.js",
    output: {
        path: path.resolve(import.meta.dirname, "dist"),
        filename: "main.js",
        clean: true,
    },
    devtool: "eval-source-map",
    devServer: {
        watchFiles: ["./src/template.html"],
    },//idk if this is necesary
    plugins: [
        new HtmlWebpackPlugin({ template: "./src/template.html" }),
        new CopyPlugin({ patterns: [{ from: "public", to: "." }] }),

    ],
    module: {
        rules: [
            { test: /\.css$/i, use: ["style-loader", "css-loader"] },
            { test: /\.(png|svg|jpg|jpeg|gif|webp)$/i, type: "asset/resource" },
            // only if you installed html-loader:
            { test: /\.html$/i, loader: "html-loader" },
        ],
    },
};