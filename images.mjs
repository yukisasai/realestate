/** 07 不動産「土間の家 / DOMA」ガレージハウス */
import { writeFileSync, mkdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { architecture, texture, atmosphere, portraitBox } from '../_shared/scenes.mjs';
const OUT = resolve(dirname(fileURLToPath(import.meta.url)), 'images');
mkdirSync(OUT, { recursive: true });
const put = (n, s) => writeFileSync(resolve(OUT, n + '.svg'), s, 'utf8');

const NAVY='#16202B', SKY='#D6DEE6', CONC='#B4B7B5', LINE='#16202B', AMBER='#D99A2B';

put('hero',   architecture({ w:1600,h:1000, sky:SKY, ground:CONC, line:LINE, accent:AMBER, variant:'garage', label:'外観' }));
put('og',     architecture({ w:1200,h:630,  sky:SKY, ground:CONC, line:LINE, accent:AMBER, variant:'garage', label:'OGP' }));
put('ext-01', architecture({ w:1000,h:750,  sky:'#E2E8ED', ground:'#A9ACAA', line:LINE, accent:AMBER, variant:'garage', label:'正面' }));
put('ext-02', architecture({ w:1000,h:750,  sky:'#CBD5DE', ground:'#BFC2C0', line:LINE, accent:AMBER, variant:'flat',   label:'側面' }));
put('int-01', texture({ w:1000,h:750, base:'#C2C0BB', tint:'#2A2E31', kind:'concrete', label:'土間' }));
put('int-02', texture({ w:1000,h:750, base:'#A8A6A0', tint:'#24282B', kind:'concrete', label:'ガレージ床' }));
put('mood',   atmosphere({ w:1400,h:600, palette:[NAVY,'#24405C','#3A2E22'], seed:14, light:.25, label:'夜景' }));
put('owner',  portraitBox({ w:800,h:1000, bg:'#DDE3E8', ink:NAVY, accent:AMBER, label:'実写差し替え', note:'オーナー / ガレージ内' }));
put('v-01',   portraitBox({ w:400,h:400, bg:'#DDE3E8', ink:NAVY, accent:AMBER, label:'入居者', note:'' }));
put('v-02',   portraitBox({ w:400,h:400, bg:'#CBD5DE', ink:NAVY, accent:AMBER, label:'入居者', note:'' }));
console.log('✓ 07-realestate 10枚');
