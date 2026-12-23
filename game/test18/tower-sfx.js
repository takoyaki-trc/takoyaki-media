'use strict';
// Original, short synthesized arcade sounds. Uses the existing BGM context and mute switch.
window.TowerSfx=(()=>{
 const cache=new WeakMap();
 const durations={thunder:1.30,attack:.36,hurt:.42,hit:.31,block:.24};
 function waveform(kind,sr){
  const length=Math.round(durations[kind]*sr),samples=new Float32Array(length);
  let state=0x45ac231,low=0,phase=0;
  for(let i=0;i<length;i++){
   const t=i/sr;state=(Math.imul(state,1664525)+1013904223)>>>0;const n=state/2147483648-1;
   low+=.045*(n-low);const high=n-low;let v=0;
   const env=(a,d)=>t<a?t/a:Math.exp(-(t-a)/d);
   if(kind==='thunder'){
    const crack=env(.008,.07)*(high*.62+low*.55),rumble=env(.045,.40)*(low*2.3+Math.sin(2*Math.PI*(63*t-17*t*t))*.31);
    const t2=t-.18,after=t2>0?Math.min(1,t2/.012)*Math.exp(-t2/.19)*(high*.16+low*.7):0;
    v=crack+rumble+after;
   }else if(kind==='attack'){
    phase+=2*Math.PI*(210+1700*Math.pow(t/.36,.6))/sr;
    v=env(.06,.085)*(high*.37+Math.sin(phase)*.24+Math.sin(phase*1.51)*.13);
   }else if(kind==='hurt'||kind==='hit'){
    const hurt=kind==='hurt',freq=hurt?130:185;
    phase+=2*Math.PI*(freq*.38+freq*.62*Math.exp(-t*16))/sr;
    v=env(.006,hurt?.11:.075)*(high*.45+Math.sin(phase)*.65+low*.7);
   }else{
    v=env(.006,.045)*(Math.sin(2*Math.PI*690*t)*.35+Math.sin(2*Math.PI*1030*t)*.25+high*.20);
   }
   const fade=Math.min(1,(length-i-1)/(sr*.035));samples[i]=Math.tanh(v*.8)*fade;
  }
  // A gentle limiter keeps SFX below clipping even during music.
  return samples;
 }
 function play(kind){
  if(!Object.prototype.hasOwnProperty.call(durations,kind))return;
  const out=window.__chronicleBgmController?.audioOutput?.();if(!out)return;
  try{const {ctx,master}=out;let buffers=cache.get(ctx);if(!buffers){buffers=new Map();cache.set(ctx,buffers)}
   if(!buffers.has(kind)){const pcm=waveform(kind,ctx.sampleRate),b=ctx.createBuffer(1,pcm.length,ctx.sampleRate);b.getChannelData(0).set(pcm);buffers.set(kind,b)}
   const source=ctx.createBufferSource(),volume=ctx.createGain();source.buffer=buffers.get(kind);volume.gain.value=kind==='thunder'?.72:.52;source.connect(volume);volume.connect(master);source.onended=()=>{source.disconnect();volume.disconnect()};source.start();
  }catch(e){/* Sound must never prevent play or settlement. */}
 }
 return {play};
})();
