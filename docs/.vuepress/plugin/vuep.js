
const mdContainer = require('markdown-it-container');


module.exports = (_options, _context) => {
  return {
    name: "vuepress-plugin-vuep",
    extendMarkdown: md => {
      // md.use(mdContainer, 'vuep', {
      //   // validate(params) {
      //   //   return params.trim().match(/^vuep\s*(.*)$/);
      //   // },
      //   render(tokens, idx) {
      //     var content = ''
      //     if (tokens[idx].type === 'container_vuep_open') {
      //       const nextContent = tokens[idx + 1].content
      //        content += tokens[idx + 1].content;
      //        content += tokens[idx + 2].content
      //       console.log('content',nextContent)
      //       return `<vuep value="${content}">`;
      //     }else if(tokens[idx].type === 'container_vuep_close'){
      //       return '</vuep>';
      //     }
          
      //   }
      // });

      // const defaultRender = md.renderer.rules.html_block;
      // md.renderer.rules.html_block = (tokens, idx, options, env, self) => {
      //   const token = tokens[idx];
      //   // 判断该 fence 是否在 :::demo 内
      //   const nextToken = tokens[idx + 1];
      //   const isInDemoContainer = token && token.content.includes('<script v-pre');
      //   if ( isInDemoContainer) {
      //     // console.log('token',token.content)
      //     return '<script v-pre>' + md.utils.escapeHtml(token.content) + '</script>'
      //     // return `<template slot="highlight"><pre v-pre><code class="html">${md.utils.escapeHtml(token.content)}</code></pre></template>`;
      //   }
      //   return defaultRender(tokens, idx, options, env, self);
      // };
    }
  };
}
