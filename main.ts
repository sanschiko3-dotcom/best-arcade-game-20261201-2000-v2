import {cpSync,mkdirSync,writeFileSync} from 'node:fs';
import {buildDossier} from './vendor/makefun-game.ts';
const out=process.env.MAKEFUN_OUTPUT_DIR || '/output';
// Output folders are created before the deterministic inventory is assembled.
mkdirSync(out,{recursive:true});
for(const name of ['game','screenshots'])cpSync(new URL(name,import.meta.url),`${out}/${name}`,{recursive:true});
writeFileSync(`${out}/dossier.json`,buildDossier(out,{text_max_bytes:163840,screenshots:{max:4,max_bytes:262144},game_max_files:993,game_max_bytes:50331648}));
