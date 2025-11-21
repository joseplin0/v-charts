
window.VUEP_FORM_RESOURCE = [
  '<script src="https://cdn.jsdelivr.net/npm/v-charts/lib/index.min.js"><\/script>'
]
window.VUEP_RESOURCE = [
  "https://cdn.jsdelivr.net/npm/vue/dist/vue.min.js",
  "https://cdn.jsdelivr.net/npm/echarts/dist/echarts.min.js",
  "https://cdn.jsdelivr.net/npm/echarts-amap/dist/echarts-amap.min.js",
  "https://cdn.jsdelivr.net/npm/echarts/dist/extension/bmap.min.js",
  "https://cdn.jsdelivr.net/npm/echarts-liquidfill/dist/echarts-liquidfill.min.js",
  "https://cdn.jsdelivr.net/npm/echarts-wordcloud/dist/echarts-wordcloud.min.js",
  "https://cdn.jsdelivr.net/npm/v-charts/lib/style.min.css"
]

import Vuep from 'vuep/src/index'
import 'vuep/dist/vuep.css'
import VeChart from '../index.min.js'
import '../style.min.css'

export default ({ Vue,isServer, options, router }) => {
  if(!isServer){
    Vue.use(Vuep /*, { codemirror options } */)
    Vue.use(VeChart)
  }
};