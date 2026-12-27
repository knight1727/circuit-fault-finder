// Black and white screenshot for the report (needs npm start).
import { shoot } from './shot.js';
const css = ":root{--ink:#111;--soft:#444;--line:#aaa;--page:#fff;--panel:#fff;--main:#222;--bad:#000;--edge:#666;--on:#fff;--focus:#000;color-scheme:light}html{filter:grayscale(1)}section{border:1px solid #999}.sum{border:0}.sus .body{fill:#bbb;stroke:#000}.point circle{stroke:#000}.point.next circle{fill:#000}.key span::before{background:#bbb}";
await shoot([{ file: 'report/figures/tool.png', url: 'http://127.0.0.1:4403/', width: 1240, height: 610, scale: 2, prepare: `document.head.insertAdjacentHTML('beforeend', '<style>' + ${JSON.stringify(css)} + '</style>');document.querySelector('#best').click();new Promise((r) => setTimeout(r, 700))` }]);
