import {upgrades} from './config.js';
import {controls} from './input.js';
import {createWorld,begin,choose,update,buy} from './world.js';
import {render} from './render.js';
import {mulberry32} from './random.js';
import {preset} from './shots.js';
const canvas=document.querySelector('canvas'),ctx=canvas.getContext('2d'),input=controls(canvas),params=new URLSearchParams(location.search);
let state=createWorld(mulberry32(Number(params.get('seed')||1))),audio,muted=false,last=0;
preset(state,params.get('shot'));
state.aimX=800;state.aimY=350;
canvas.setAttribute('aria-label','Emberfall Harbor wave defense. Enter to launch.');
function beep(f,d){if(!audio||muted)return;let o=audio.createOscillator(),g=audio.createGain();o.frequency.value=f;g.gain.setValueAtTime(.04,audio.currentTime);g.gain.exponentialRampToValueAtTime(.001,audio.currentTime+d);o.connect(g).connect(audio.destination);o.start();o.stop(audio.currentTime+d);}
function frame(now){let dt=Math.min(.035,(now-last)/1000);last=now;let s=state;if(input.click||Object.values(input.keys).some(Boolean)){audio??=new AudioContext();audio.resume();}if(input.keys.m){muted=!muted;input.keys.m=false;}if(input.keys.p){s.paused=!s.paused;input.keys.p=false;}if(s.screen==='start'){for(let n=0;n<4;n++)if(input.keys[n+1]||(input.click&&input.y>366&&input.y<450&&Math.floor((input.x-335)/215)===n))s.loadout=n;if(input.keys.enter||(input.click&&input.y>570)){s.hull=s.loadout===1?140:s.loadout===2?80:100;begin(s);}}else if(s.screen==='decision'){if(input.click&&input.y>=478&&input.y<655){let n=Math.floor((input.y-478)/59)*4+Math.floor((input.x-335)/215);if(upgrades[n]&&s.credits>=80+n*25){s.credits-=80+n*25;buy(s,n);}}else if(input.keys['1']||input.keys['2']||(input.click&&input.y>355&&input.y<420)){choose(s,input.keys['1']?0:input.keys['2']?1:input.x<770?0:1);input.keys['1']=input.keys['2']=false;}}else if(s.screen==='end'){if(input.keys.r){state=createWorld(mulberry32(1));input.keys.r=false;}}else if(!s.paused&&!params.has('shot'))update(s,input,dt,beep);s.aimX=input.x;s.aimY=input.y;input.click=false;render(ctx,s);requestAnimationFrame(frame);}requestAnimationFrame(frame);
