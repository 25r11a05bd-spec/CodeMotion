try{if(localStorage.theme==='light')document.documentElement.className='light';}catch(e){}
function theme(){const l=document.documentElement.classList.toggle('light');try{localStorage.theme=l?'light':'dark';}catch(e){}}
