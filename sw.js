const VERSION = 'e4a38759c6fce334'
const FILES = ["assets/CheatsheetTool-CmitPvsL.js","assets/DataPlaygroundTool-D4U63WLV.css","assets/DataPlaygroundTool-D8mUm1X0.js","assets/abnfDiagram-YUKMZFIV-Sk11o-i6.js","assets/algebriteWorker-DICACpaY.js","assets/arc-C-BplcxS.js","assets/architectureDiagram-47P4ROYG-CfYGtAoU.js","assets/babel-Dw5Eu3O9.js","assets/blockDiagram-E7TT5TSB-C7UKrcL1.js","assets/c4Diagram-CRA5TL53-BZ9ITgNu.js","assets/channel-BQHnIyDv.js","assets/chineseResources-DDw2FHsd.js","assets/chunk-2Q5K7J3B-QT-JU0t8.js","assets/chunk-5VM5RSS4-DDfFd66q.js","assets/chunk-7TKQ45FW-w_k8AXhL.js","assets/chunk-AW2ZBBNX-CzYYjupz.js","assets/chunk-FVRAUYC3-C5n47ry5.js","assets/chunk-HTAEGDNF-Cj61VI5O.js","assets/chunk-JWPE2WC7-BWjcdTHr.js","assets/chunk-KQW6MTUR-CjMn88-h.js","assets/chunk-XXDRQBXY-DBM2ZO7I.js","assets/classDiagram-v2-K4WV4PDN-C5FSRizK.js","assets/common-C-y9RR26.js","assets/cose-bilkent-JH36ORCC-D0n_Kk6T.js","assets/cynefin-EF2NZ3EQ-CZLZXTmV.js","assets/cynefinDiagram-3GCD6N5R-29lXUnvv.js","assets/cytoscape.esm-Ix0LnXOy.js","assets/dagre-W4DXFKR2-C7NmNYzh.js","assets/defaultLocale-DX6XiGOO.js","assets/diagram-2UJZ2QOL-BQl8pmct.js","assets/diagram-OVF4WLC6-DcJ4lFqL.js","assets/diagram-PFPMY2P6-Bok4Wd-M.js","assets/diagram-UMYRVEAY-xRVJBMjX.js","assets/diagram-YEKJPTXX-B1wujnIT.js","assets/diagram-ZIFT7M5P-CnBcvaZo.js","assets/ebnfDiagram-VR2GEFS7-DLw3_eXF.js","assets/elk-IJKZMXRS-BVTP4ihI.js","assets/erDiagram-O2IAPWRE-D7uVOmKd.js","assets/estree-DlGR-zBs.js","assets/flowDiagram-OXPTDLAJ-BxiFGGdf.js","assets/ganttDiagram-R7TSEDQI-Dgm-t6w-.js","assets/gitGraphDiagram-XJZIOB7I-X2Sqs2up.js","assets/graph-Bn3Yngep.js","assets/graphql-Houc-vhO.js","assets/html-Cdlyoy-I.js","assets/index-CmabdgXr.js","assets/index-DgEso02R.css","assets/infoDiagram-5W2HQ5XZ-CrTpuIb-.js","assets/init-Gi6I4Gst.js","assets/ishikawaDiagram-K3B6WC7H-BP93rAkr.js","assets/journeyDiagram-COXZFDF6-CmhSDWwV.js","assets/kanban-definition-P3RFRI5V-CGVTPXuM.js","assets/linear-BR3p3-L1.js","assets/markdown-Da4luf4E.js","assets/mindmap-definition-LZFPQGKD-DKkrloTN.js","assets/nerdamerWorker-yGX1kYwE.js","assets/ordinal-Cboi1Yqb.js","assets/pegDiagram-BGZESJAR-dPTlw1WY.js","assets/pieDiagram-CAPJLFHJ-DNOkeSb4.js","assets/postcss-2VMvKpSM.js","assets/pythonWorker-DNQzqLRX.js","assets/qrReadOps-BmCAlMuY.js","assets/quadrantDiagram-GDMTTRAM-CtPjCKJT.js","assets/railroadDiagram-SM67HX2B-BaMrW6eS.js","assets/regexWorker-pMZMrArR.js","assets/requirementDiagram-X7JNWC4A-D-1mC1vC.js","assets/sankeyDiagram-UM26HJRW-CbsyjWtV.js","assets/sequenceDiagram-ZO4K6R2Y-DWjJEusf.js","assets/sizeCapture-INFHLROL-DtlD632I.js","assets/standalone-fOeV0Vsa.js","assets/stateDiagram-v2-TBUQTH76-CSa4VvjB.js","assets/swimlanes-N4OXWK64-C9O9EGNT.js","assets/swimlanesDiagram-K3J5GTZL-DIvYp_c2.js","assets/timeline-definition-YOQAKGHF-DpR9xLIY.js","assets/typescript-CpwMS6-X.js","assets/usecaseDiagram-VIAY4XPW-5Wxp1E9W.js","assets/vennDiagram-BLWOH2XV-XKnx3U8o.js","assets/wardleyDiagram-YMQ3BMBF-ChoWJj6H.js","assets/xmllint-CcuGSrO9.wasm","assets/xmllint-browser-B74SeJE4.js","assets/xychartDiagram-TAQBALBS-AmaNgObW.js","assets/yaml-CwaMJBxz.js","assets/zxing_reader-xXr49bmf.wasm","icons/favicon.svg","icons/icon-192.png","icons/icon-512.png","icons/icon-maskable-512.png","index.html","manifest.webmanifest","sqlite/sqlite3-opfs-async-proxy.js","sqlite/sqlite3.mjs","sqlite/sqlite3.wasm"]
const CACHE_PREFIX = `supercharger:${self.registration.scope}:`
const CACHE_NAME = `${CACHE_PREFIX}${VERSION}`
const ASSETS = FILES.map(file => new URL(file, self.registration.scope).href)
const SHELL = new URL('index.html', self.registration.scope).href

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(ASSETS)))
  // Updates wait until existing windows close so in-memory tool text is preserved.
})

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const names = await caches.keys()
    await Promise.all(names.filter(name => name.startsWith(CACHE_PREFIX) && name !== CACHE_NAME)
      .map(name => caches.delete(name)))
    await self.clients.claim()
  })())
})

self.addEventListener('fetch', event => {
  const { request } = event
  if (request.method !== 'GET') return
  const url = new URL(request.url)
  const scope = new URL(self.registration.scope)
  if (url.origin !== scope.origin) return
  const isShell = request.mode === 'navigate' &&
    (url.pathname === scope.pathname || url.pathname === new URL(SHELL).pathname)
  const asset = isShell ? SHELL : `${url.origin}${url.pathname}`
  if (!ASSETS.includes(asset)) return
  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME)
    return (await cache.match(asset)) || fetch(request)
  })())
})
