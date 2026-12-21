const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)]
const demo=$('#demo'),video=$('video'),large=$('#larger')
$('#play').onclick=()=>{demo.showModal();video.currentTime=0;video.play().catch(()=>{})}
demo.onclose=()=>video.pause()
for(const d of all('dialog')){
 d.querySelector('.close').onclick=()=>d.close()
 d.onclick=e=>{if(e.target===d)d.close()}
}
const steps={
 map:['Find it by place.','Remember the room but not the title? With location enabled, tap a pin on the Watch map to find recordings saved nearby.','Apple Watch Map showing two recording pins'],
 read:['Keep the original.',$('#step').textContent,$('#feature').alt],
 wrist:['Hands full?','Record directly on your Watch or control the paired iPhone. Open a saved transcript on your wrist and share a short excerpt when Watch reading is enabled.','A transcript excerpt on Apple Watch'],
 send:['Choose what goes.','Send the audio, the available words or both. See the filenames before you share and keep the rest of your notes to yourself.','Audio and transcript options in the share menu']
}
function select(group,button){all(group).forEach(el=>el.setAttribute('aria-pressed',String(el===button)))}
for(const b of all('[data-step]'))b.onclick=()=>{
 select('[data-step]',b);const id=b.dataset.step,entry=steps[id]
 $('#step-title').textContent=entry[0];$('#step').textContent=entry[1]
 const pic=$('#feature');pic.src=id+'.webp';pic.alt=entry[2];pic.classList.toggle('square',id==='wrist'||id==='map')
}
for(const b of all('[data-look]'))b.onclick=()=>{
 select('[data-look]',b);$('#sheet').src=b.dataset.look+'.webp'
 $('#sheet').alt='Example of meeting minutes in the '+b.textContent+' style'
 $('#caption').textContent=b.textContent+' · Fictional example · Tap to enlarge'
}
$('.zoom').onclick=()=>{$('#large').src=$('#sheet').src;$('#large').alt=$('#sheet').alt;large.showModal()}
const signal=$('#spectrum'),ctx=signal.getContext('2d')
function paint(){
 const w=signal.clientWidth,h=signal.clientHeight,d=Math.min(devicePixelRatio||1,2)
 signal.width=w*d;signal.height=h*d;ctx.scale(d,d)
 const hue=ctx.createLinearGradient(0,0,w,0)
 hue.addColorStop(0,'#36686105');hue.addColorStop(.38,'#11ffc81a');hue.addColorStop(.62,'#40eddfca');hue.addColorStop(.8,'#66c5ff');hue.addColorStop(1,'#827af4')
 ctx.strokeStyle=hue;ctx.lineWidth=1.2
 for(let n=0;n<46;n++){
 const z=n/45-.5;ctx.globalAlpha=.17+.42*(1-Math.abs(2*z))
 ctx.beginPath()
 for(let x=0;x<=w;x+=2){let t=x/w,y=.56+.12*z+.144*Math.sin(t*11+z*3)+.056*Math.sin(t*23+z*5)+.038*Math.cos(t*29-z*1.6)
 ctx.lineTo(x,h*y)}
 ctx.stroke()}
}
paint();window.addEventListener('resize',paint)

const choices = {
  source: [$('#ai-copy').textContent, $('#example-image').alt],
  review: ['Check the two suggestions against the notes. Oslo goes under Location and Ana under Attendees. Edit either one or switch it off before applying.', 'Sample review showing the location and attendee with editable fields and quotes'],
  tools: ['Choose Smart Fill for the words. Choose Smart Layout to rearrange or hide fields. Each change waits for your approval.', 'Smart Tools menu with Smart Fill and Smart Layout']
}
for(const button of all('[data-ai]')) button.onclick=()=>{
  const key=button.dataset.ai
  select('[data-ai]',button)
  $('#ai-copy').textContent=choices[key][0]
  $('#example-image').src=key+'.webp'
  $('#example-image').alt=choices[key][1]
}
