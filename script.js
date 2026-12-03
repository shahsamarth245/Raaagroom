// Shared JavaScript interactions for RaagRoom
const menuButton = document.querySelector('.menu-toggle');
if (menuButton) menuButton.addEventListener('click', () => document.querySelector('.site-header nav').classList.toggle('open'));

// Instrument search + category filtering (DOM manipulation)
const instrumentSearch = document.getElementById('instrumentSearch');
if (instrumentSearch) {
  const filter = document.getElementById('categoryFilter');
  const cards = [...document.querySelectorAll('#instrumentGrid .instrument-card')];
  const updateCards = () => {
    const term = instrumentSearch.value.toLowerCase().trim();
    let visible = 0;
    cards.forEach(card => {
      const match = card.textContent.toLowerCase().includes(term) && (filter.value === 'all' || card.dataset.category === filter.value);
      card.classList.toggle('hidden', !match); if (match) visible++;
    });
    document.getElementById('noResults').classList.toggle('hidden', visible !== 0);
  };
  instrumentSearch.addEventListener('input', updateCards); filter.addEventListener('change', updateCards);
}

// Lesson content changes based on selected learning level
const levelSelect = document.getElementById('levelSelect');
if (levelSelect) {
  const lessons = {
    beginner: [['Meet your instrument','Learn its parts, how to hold it and how to care for it.'],['Your first sounds','Practise producing clear notes without rushing.'],['Basic rhythm','Count a steady beat and repeat a simple pattern.'],['A short musical phrase','Join a few notes or chords into a tiny piece.']],
    intermediate: [['Scales and transitions','Practise major scales and smooth movement between notes.'],['Chord vocabulary','Learn common chord shapes and how they fit together.'],['Timing and dynamics','Play with a metronome and explore loud and soft sounds.'],['Learn a complete piece','Break a song into sections and combine them.']],
    advanced: [['Technique refinement','Focus on accuracy, tone and relaxed movement.'],['Expressive playing','Use dynamics, phrasing and articulation intentionally.'],['Theory in practice','Explore harmony, intervals and musical structure.'],['Performance preparation','Plan, rehearse and record a complete performance.']]
  };
  const renderLessons = () => { document.getElementById('lessonContent').innerHTML = lessons[levelSelect.value].map((item,i)=>`<article class="lesson-item"><span class="lesson-number">${i+1}</span><div><h3>${item[0]}</h3><p>${item[1]}</p></div></article>`).join(''); };
  levelSelect.addEventListener('change', renderLessons); renderLessons();
}

// Practice timer with start/pause and reset
const timerDisplay = document.getElementById('timerDisplay');
if (timerDisplay) {
  let remaining = 300, interval = null;
  const showTime = () => { timerDisplay.textContent = `${String(Math.floor(remaining/60)).padStart(2,'0')}:${String(remaining%60).padStart(2,'0')}`; };
  document.getElementById('duration').addEventListener('change', e => { clearInterval(interval); interval=null; remaining=Number(e.target.value)*60; document.getElementById('startTimer').textContent='Start'; document.getElementById('timerMessage').textContent='Timer reset for a new session.'; showTime(); });
  document.getElementById('startTimer').addEventListener('click', () => {
    if (interval) { clearInterval(interval); interval=null; document.getElementById('startTimer').textContent='Resume'; document.getElementById('timerMessage').textContent='Paused. Take a breath.'; return; }
    document.getElementById('startTimer').textContent='Pause'; document.getElementById('timerMessage').textContent='Stay focused. You are doing great!';
    interval=setInterval(()=>{ remaining--; showTime(); if(remaining<=0){clearInterval(interval);interval=null;document.getElementById('startTimer').textContent='Start again';document.getElementById('timerMessage').textContent='Session complete. Well done!';}},1000);
  });
  document.getElementById('resetTimer').addEventListener('click',()=>{clearInterval(interval);interval=null;remaining=Number(document.getElementById('duration').value)*60;showTime();document.getElementById('startTimer').textContent='Start';document.getElementById('timerMessage').textContent='Ready when you are.';}); showTime();
}

// Practice journal: validates input and stores entries in local storage
const practiceForm = document.getElementById('practiceForm');
if (practiceForm) {
  const key='raagroomPractice'; let entries=JSON.parse(localStorage.getItem(key)||'[]');
  const renderEntries=()=>{const area=document.getElementById('practiceEntries');area.innerHTML=entries.length?entries.map(e=>`<article class="entry"><strong>${escapeHTML(e.instrument)} · ${e.minutes} min</strong><p>${escapeHTML(e.notes)}</p><small>${e.date}</small></article>`).join(''):'<p class="muted">Your saved sessions will appear here.</p>';};
  practiceForm.addEventListener('submit',e=>{e.preventDefault();const instrument=document.getElementById('instrument').value,notes=document.getElementById('practiceNotes').value.trim(),minutes=Number(document.getElementById('minutes').value);if(!instrument||notes.length<3||!Number.isInteger(minutes)||minutes<1||minutes>300){document.getElementById('formMessage').textContent='Please enter valid practice details.';return;}entries.unshift({instrument,notes,minutes,date:new Date().toLocaleString()});localStorage.setItem(key,JSON.stringify(entries));practiceForm.reset();document.getElementById('minutes').value=15;document.getElementById('formMessage').textContent='Practice session saved!';renderEntries();});
  document.getElementById('clearEntries').addEventListener('click',()=>{if(confirm('Clear all saved practice entries?')){entries=[];localStorage.removeItem(key);renderEntries();}});renderEntries();
}
function escapeHTML(value){return value.replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));}

// Contact form: sends feedback through Formspree once its endpoint is added.
// Form submissions are sent through Formspree. Set 26tc1sa115@mitsgwl.ac.in
// as the recipient in the Formspree dashboard and verify that email address.
const FORMSPREE_ENDPOINT = 'https://formspree.io/f/xbgyrrwb';
const contactForm=document.getElementById('contactForm');
if(contactForm) contactForm.addEventListener('submit',async e=>{
  e.preventDefault();
  const status=document.getElementById('contactMessage');
  if(!contactForm.reportValidity()) return;
  if(FORMSPREE_ENDPOINT.includes('REPLACE_WITH_YOUR_FORM_ID')) {
    status.textContent='Feedback is not connected yet. Samarth must add the Formspree form endpoint in script.js.';
    return;
  }
  const button=contactForm.querySelector('button[type="submit"]');
  button.disabled=true; button.textContent='Sending...'; status.textContent='';
  try {
    const response=await fetch(FORMSPREE_ENDPOINT,{method:'POST',body:new FormData(contactForm),headers:{'Accept':'application/json'}});
    if(response.ok) { status.textContent='Thank you! Your feedback has been sent successfully.'; contactForm.reset(); }
    else { const data=await response.json().catch(()=>({})); status.textContent=data.errors?.map(error=>error.message).join(', ') || 'Sorry, your message could not be sent. Please try again.'; }
  } catch(error) { status.textContent='Network error. Please check your connection and try again.'; }
  finally { button.disabled=false; button.textContent='Send message'; }
});
