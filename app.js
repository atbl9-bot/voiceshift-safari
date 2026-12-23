(() => {
  const $ = id => document.getElementById(id);
  const startBtn=$('startBtn'), stopBtn=$('stopBtn'), status=$('status'), message=$('message');
  const monitorToggle=$('monitorToggle'), meterFill=$('meterFill'), level=$('level');
  const intensity=$('intensity'), intensityValue=$('intensityValue');
  let stream=null, ctx=null, source=null, high=null, low=null, shaper=null, modOsc=null, modGain=null, output=null, analyser=null, raf=0, preset='natural';
  const say=t=>message.textContent=t;
  function curve(amount){const n=44100,c=new Float32Array(n);const k=amount*100+1;for(let i=0;i<n;i++){const x=i*2/n-1;c[i]=(1+k)*x/(1+k*Math.abs(x));}return c;}
  async function start(){
    if(!navigator.mediaDevices?.getUserMedia){say('Microphone access needs a supported browser and a secure HTTPS page.');return;}
    try{
      stream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:false,noiseSuppression:false,autoGainControl:false}});
      ctx=new (window.AudioContext||window.webkitAudioContext)();
      if(ctx.state==='suspended') await ctx.resume();
      source=ctx.createMediaStreamSource(stream);
      high=ctx.createBiquadFilter();high.type='highpass';
      low=ctx.createBiquadFilter();low.type='lowpass';
      shaper=ctx.createWaveShaper();shaper.oversample='4x';
      output=ctx.createGain();output.gain.value=monitorToggle.checked?0.8:0;
      analyser=ctx.createAnalyser();analyser.fftSize=512;
      source.connect(high);high.connect(low);low.connect(shaper);shaper.connect(output);output.connect(analyser);analyser.connect(ctx.destination);
      modOsc=ctx.createOscillator();modOsc.type='sine';modGain=ctx.createGain();modGain.gain.value=0;modOsc.connect(modGain);modGain.connect(output.gain);modOsc.start();
      apply();startMeter();
      status.textContent='ON';status.classList.add('on');startBtn.disabled=true;stopBtn.disabled=false;
      say('Microphone is active. Select an effect. Use headphones to reduce feedback.');
    }catch(e){say('Microphone could not start: '+(e.message||e)+'. Check Safari site permissions and try again.');}
  }
  function apply(){
    if(!ctx)return;const v=Number(intensity.value)/100;
    const settings={
      natural:[80,18000,0,0],
      radio:[450,3200,.15,0],
      telephone:[300,3400,.08,0],
      robot:[120,5200,.05,1],
      deep:[70,2400,.12,0],
      bright:[180,12000,.04,0]
    }[preset];
    high.frequency.setTargetAtTime(settings[0],ctx.currentTime,.03);
    low.frequency.setTargetAtTime(settings[1],ctx.currentTime,.03);
    shaper.curve=curve(settings[2]+v*(preset==='robot'?.22:.12));
    modOsc.frequency.setTargetAtTime(preset==='robot'?35+v*85:0,ctx.currentTime,.03);
    modGain.gain.setTargetAtTime(preset==='robot'?v*.45:0,ctx.currentTime,.03);
  }
  function startMeter(){
    const data=new Uint8Array(analyser.frequencyBinCount);
    const tick=()=>{if(!analyser)return;analyser.getByteTimeDomainData(data);let sum=0;for(const x of data){const y=(x-128)/128;sum+=y*y;}const pct=Math.min(100,Math.round(Math.sqrt(sum/data.length)*260));meterFill.style.width=pct+'%';level.textContent=pct+'%';raf=requestAnimationFrame(tick);};tick();
  }
  function stop(){
    cancelAnimationFrame(raf);if(stream)stream.getTracks().forEach(t=>t.stop());
    if(modOsc)try{modOsc.stop()}catch{};if(ctx)ctx.close().catch(()=>{});
    stream=ctx=source=high=low=shaper=modOsc=modGain=output=analyser=null;
    meterFill.style.width='0%';level.textContent='0%';status.textContent='OFF';status.classList.remove('on');
    startBtn.disabled=false;stopBtn.disabled=true;say('Microphone stopped.');
  }
  startBtn.addEventListener('click',start);stopBtn.addEventListener('click',stop);
  monitorToggle.addEventListener('change',()=>{if(output&&ctx)output.gain.setTargetAtTime(monitorToggle.checked?0.8:0,ctx.currentTime,.04);});
  intensity.addEventListener('input',()=>{intensityValue.value=intensity.value+'%';apply();});
  document.querySelectorAll('[data-preset]').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('[data-preset]').forEach(x=>x.classList.remove('selected'));b.classList.add('selected');preset=b.dataset.preset;apply();say(b.querySelector('b').textContent+' effect selected.');}));
  document.addEventListener('visibilitychange',()=>{if(document.hidden&&ctx&&ctx.state==='running')ctx.suspend();});
  window.addEventListener('pagehide',stop);
  if('serviceWorker' in navigator && location.protocol==='https:') navigator.serviceWorker.register('./sw.js').catch(()=>{});
})();