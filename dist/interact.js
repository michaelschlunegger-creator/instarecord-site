const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)]
const demo=$('#demo'),video=$('video'),large=$('#larger')
$('#play').onclick=()=>{demo.showModal();video.currentTime=0;video.play().catch(()=>{})}
demo.onclose=()=>video.pause()
for(const d of all('dialog')){
 d.querySelector('.close').onclick=()=>d.close()
 d.onclick=e=>{if(e.target===d)d.close()}
}
function select(group,button){all(group).forEach(el=>el.setAttribute('aria-pressed',String(el===button)))}
for(const b of all('[data-look]'))b.onclick=()=>{
 select('[data-look]',b);$('#sheet').src=b.dataset.look+'.webp'
 $('#sheet').alt='Example of meeting minutes in the '+b.textContent+' style'
 $('#caption').textContent=b.textContent+' · Fictional example · Tap to enlarge'
}
$('.zoom').onclick=()=>{$('#large').src=$('#sheet').src;$('#large').alt=$('#sheet').alt;large.showModal()}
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

// Keep the screenshot links usable even without a dialog or JavaScript.
const screens = $('#screens')
const shots = all('.shots a')
let current = 0
function showScreen(index) {
  current = (index + shots.length) % shots.length
  const link = shots[current]
  const device = link.closest('.watches') ? 'Apple Watch' : 'iPhone'
  $('#screen-title').textContent = device + ' · ' + link.querySelector('strong').textContent
  $('#position').textContent = (current + 1) + ' / ' + shots.length
  $('#screen-image').alt = link.querySelector('img').alt
  $('#screen-image').src = link.href
  $('#original').href = link.href
}
for (const link of all('.shots a, .detail')) {
  link.onclick = event => {
    if (!screens.showModal || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    showScreen(shots.findIndex(shot => shot.href === link.href))
    screens.showModal()
  }
}
$('#next').onclick = () => showScreen(current + 1)
$('#previous').onclick = () => showScreen(current - 1)
screens.onkeydown = event => {
  if (event.key === 'ArrowRight') showScreen(current + 1)
  if (event.key === 'ArrowLeft') showScreen(current - 1)
}
