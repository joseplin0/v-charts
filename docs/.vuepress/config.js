const isProd = process.env.NODE_ENV == "production";

module.exports = {
  base: isProd ? "/v-charts/" : "/",
  head: [
    // ['link', { rel: 'stylesheet', href: 'https://cdn.jsdelivr.net/npm/vuep-magic-patch/dist/vuep.css' }],
    ["script", { src: "https://unpkg.com/babel-standalone/babel.min.js" }]
  ],
  locales: {
    "/": {
      lang: "zh-CN" // 将会被设置为 <html> 的 lang 属性
    },
    "/en/": {
      lang: "en-US" // 将会被设置为 <html> 的 lang 属性
    }
  },
  plugins: [
    require('./plugin/vuep')
  ]
};
