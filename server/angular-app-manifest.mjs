
export default {
  bootstrap: () => import('./main.server.mjs').then(m => m.default),
  inlineCriticalCss: true,
  baseHref: '/Mr.beer/',
  locale: undefined,
  routes: undefined,
  entryPointToBrowserMapping: {},
  assets: {
    'index.csr.html': {size: 610, hash: 'd70facb3aa9ea78cc92ebb989f6a6dbfa937c39c1eef15f4f02d057fb37f4bb3', text: () => import('./assets-chunks/index_csr_html.mjs').then(m => m.default)},
    'index.server.html': {size: 1012, hash: '1690773cb0972fa5624e84056134d51dfad25796aff9078c2f86eb561a690b7f', text: () => import('./assets-chunks/index_server_html.mjs').then(m => m.default)},
    'styles-IT375PSO.css': {size: 1149, hash: 'uKTtNPIt/hA', text: () => import('./assets-chunks/styles-IT375PSO_css.mjs').then(m => m.default)}
  },
};
