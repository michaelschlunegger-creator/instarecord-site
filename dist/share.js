const button = document.getElementById('share')
const message = document.getElementById('result')
const url = 'https://instarecord-site.pages.dev/'
if(navigator.share || navigator.clipboard?.writeText){
  button.hidden=false
  if(!navigator.share) button.textContent='Copy link'
  button.addEventListener('click',async()=>{
    message.textContent=''
    try{
      if(navigator.share) await navigator.share({title:'InstaRecord',text:'Record, transcribe and share voice notes, interviews, lectures and meetings. Control iPhone recording from your Apple Watch.',url})
      else {await navigator.clipboard.writeText(url);message.textContent='Website link copied.'}
    }catch(error){ if(error.name!=='AbortError') message.textContent='Use the link below to copy the website address.' }
  })
}
