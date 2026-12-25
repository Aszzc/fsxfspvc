/* Progressive enhancement: no content is hidden when scripts are unavailable. */
const reduce = matchMedia('(prefers-reduced-motion: reduce)');
const header = document.querySelector('.site-header');
let frame = 0;
const updateHeader = () => {
  cancelAnimationFrame(frame);
  frame = requestAnimationFrame(() => header?.classList.toggle('xfs-scrolled', scrollY > 12));
};
addEventListener('scroll', updateHeader, { passive: true });
updateHeader();

if (!reduce.matches && 'IntersectionObserver' in window && 'animate' in Element.prototype) {
  const reveal = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      reveal.unobserve(entry.target);
      if (reduce.matches || entry.target.contains(document.activeElement)) continue;
      entry.target.animate([{ opacity: .68, transform: 'translateY(22px)' }, { opacity: 1, transform: 'none' }], {
        duration: 560, easing: 'cubic-bezier(.22,.75,.25,1)'
      });
    }
  }, { threshold: 0.12 });
  // Only animate elements below the initial viewport; no delayed first paint or repeated motion.
  document.querySelectorAll('[data-reveal],.focus-item,.process-phase,.update-card,.other-list li,.requirements,.product-page-grid>article,.capability-card,.guide-block,.contact-card').forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.height > 0 && rect.top >= innerHeight) reveal.observe(el);
  });
}
// One frame per pointer update. All offsets are relative to the hovered surface.
const fine = matchMedia('(hover:hover) and (pointer:fine)');
let surface;
let pending;
function resetPointer() {
  cancelAnimationFrame(pending);
  if (!surface) return;
  for (const key of ['--dx', '--dy', '--mx', '--my']) surface.style.removeProperty(key);
  surface = null;
}
document.addEventListener('pointermove', event => {
  if (reduce.matches || !fine.matches || event.pointerType !== 'mouse') return;
  const target = event.target.closest('.film,[data-parallax],.page-header,.update-hero,.focus-item,.other-list li,.workshop,.xfs-photo-button,.contact-card,.update-card');
  if (target !== surface) resetPointer();
  if (!target) return;
  surface = target;
  cancelAnimationFrame(pending);
  pending = requestAnimationFrame(() => {
    const rect = target.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;
    target.style.setProperty('--mx', x * 100 + '%');
    target.style.setProperty('--my', y * 100 + '%');
    target.style.setProperty('--dx', (0.5 - x) * Math.min(32, rect.width * .026) + 'px');
    target.style.setProperty('--dy', (0.5 - y) * Math.min(24, rect.height * .03) + 'px');
  });
}, { passive: true });
document.documentElement.addEventListener('pointerleave', resetPointer);
reduce.addEventListener('change', resetPointer);
fine.addEventListener('change', resetPointer);

const galleries = [...document.querySelectorAll('.photo-grid')];
const photos = galleries.flatMap(grid => [...grid.querySelectorAll('figure img')]);
if (photos.length && 'HTMLDialogElement' in window && typeof HTMLDialogElement.prototype.showModal === 'function') {
  const zh = document.documentElement.lang.startsWith('zh');
  const t = (en, cn) => zh ? cn : en;
  const dialog = document.createElement('dialog');
  dialog.className = 'xfs-photo-dialog';
  dialog.setAttribute('aria-labelledby', 'xfs-photo-title');
  const toolbar = document.createElement('div'); toolbar.className = 'xfs-photo-toolbar';
  const title = document.createElement('p'); title.id='xfs-photo-title'; title.className='xfs-photo-title';
  const close = document.createElement('button'); close.type='button'; close.className='xfs-photo-close'; close.textContent='\u00d7'; close.setAttribute('aria-label',t('Close photo','\u5173\u95ed\u56fe\u7247'));
  toolbar.append(title,close);
  const img = document.createElement('img'); img.className='xfs-photo-main';
  const controls = document.createElement('div'); controls.className='xfs-photo-controls';
  const prev=document.createElement('button'); prev.type='button'; prev.textContent='\u2039'; prev.setAttribute('aria-label',t('Previous photo','\u4e0a\u4e00\u5f20'));
  const next=document.createElement('button'); next.type='button'; next.textContent='\u203a'; next.setAttribute('aria-label',t('Next photo','\u4e0b\u4e00\u5f20'));
  const counter=document.createElement('output'); counter.setAttribute('aria-live','polite');
  controls.append(prev,counter,next);
  dialog.append(toolbar,controls);
  document.body.append(dialog);
  let index=0, origin=null;
  const render = () => {
    if (!img.isConnected) controls.before(img); const photo=photos[index]; img.src=photo.currentSrc||photo.src; img.alt=photo.alt;
    title.textContent=photo.alt; counter.textContent=(index+1)+' / '+photos.length;
    if (!reduce.matches) img.animate([{opacity:.55},{opacity:1}],{duration:180,easing:'ease-out'});
  };
  const change = step => {index=(index+step+photos.length)%photos.length;render()};
  photos.forEach((photo,i)=>{
    const button=document.createElement('button'); button.className='xfs-photo-button';button.type='button';
    button.setAttribute('aria-label',t('Enlarge: ','\u653e\u5927\uff1a')+photo.alt);
    photo.before(button); button.append(photo);
    button.addEventListener('click',()=>{index=i;origin=button;render();dialog.showModal();close.focus()});
  });
  close.addEventListener('click',()=>dialog.close());
  prev.addEventListener('click',()=>change(-1));next.addEventListener('click',()=>change(1));
  dialog.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'){e.preventDefault();change(-1)}if(e.key==='ArrowRight'){e.preventDefault();change(1)}});
  dialog.addEventListener('click',e=>{if(e.target!==dialog)return;const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()});
  dialog.addEventListener('close',()=>{img.remove();origin?.focus()});
}
