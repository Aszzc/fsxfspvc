const reduce = matchMedia('(prefers-reduced-motion: reduce)');
const fine = matchMedia('(hover: hover) and (pointer: fine)');

function swipe(element, move, enabled = () => true) {
  let start;
  element.addEventListener('pointerdown', event => {
    start = event.pointerType === 'touch' && event.isPrimary && enabled() ? event : null;
  });
  element.addEventListener('pointercancel', () => { start = null; });
  element.addEventListener('pointerup', event => {
    if (!start || start.pointerId !== event.pointerId) return;
    const dx = event.clientX - start.clientX;
    const dy = event.clientY - start.clientY;
    start = null;
    if (Math.abs(dx) < 40 || Math.abs(dx) < Math.abs(dy)*1.5) return;
    // Suppress only a click synthesized by this swipe, never a later tap.
    const block = e => { e.preventDefault(); e.stopImmediatePropagation(); };
    element.addEventListener('click', block, {capture:true,once:true});
    setTimeout(() => element.removeEventListener('click',block,true), 350);
    move(dx < 0 ? 1 : -1);
  });
}

function point(element,event) {
  const rect = element.getBoundingClientRect();
  const x = Math.max(0, Math.min(1,(event.clientX-rect.left)/rect.width));
  const y = Math.max(0, Math.min(1,(event.clientY-rect.top)/rect.height));
  element.style.setProperty('--x', x*100+'%');
  element.style.setProperty('--y', y*100+'%');
}

function magnifier(frame) {
  const img = frame.querySelector('img');
  const clear = () => {
    frame.removeAttribute('data-lens');
    frame.querySelector('.lens')?.remove();
  };
  frame.addEventListener('pointermove', event => {
    if (reduce.matches || !fine.matches || event.pointerType !== 'mouse') return;
    point(frame,event);
    if (frame.hasAttribute('data-lens')) return;
    const lens = img.cloneNode(false);
    lens.className = 'lens';
    lens.alt = '';
    lens.removeAttribute('srcset');
    lens.src = frame.href;
    frame.setAttribute('data-lens','');
    img.after(lens);
  });
  frame.addEventListener('pointerleave',clear);
  frame.addEventListener('click',clear);
  reduce.addEventListener('change',clear);
  fine.addEventListener('change',clear);
}

function setupSpecimen(root) {
  const frames = [...root.querySelectorAll('[data-photo]')];
  const kinds = [...root.querySelectorAll('[data-kind-choice]')];
  const tones = [...root.querySelectorAll('[data-tone-choice]')];
  let tone = 0, kind = 0;
  function choose(nextTone,nextKind) {
    if (tone===nextTone && kind===nextKind) return;
    tone=nextTone;
    kind=nextKind;
    for (const frame of frames) {
      frame.hidden = Number(frame.dataset.tone)!==tone || Number(frame.dataset.kind)!==kind;
      if (!frame.hidden && !reduce.matches) {
        frame.animate([{opacity:.55,transform:'scale(1.045)'},{opacity:1,transform:'none'}],
          {duration:340,easing:'cubic-bezier(.22,.75,.25,1)'});
      }
    }
    kinds.forEach((b,i)=>b.setAttribute('aria-pressed',String(kind===i)));
    tones.forEach((b,i)=>b.setAttribute('aria-pressed',String(tone===i)));
  }
  kinds.forEach((b,i)=>b.addEventListener('click',()=>choose(tone,i)));
  tones.forEach((b,i)=>b.addEventListener('click',()=>choose(i,kind)));
  if (!root.classList.contains('thumb')) frames.forEach(magnifier);
  if (kinds.length>1) {
    swipe(root.querySelector('.frames'),step=>{
      if (tones.length>1) choose((tone+step+tones.length)%tones.length,kind);
      else choose(tone,1-kind);
    });
  }
  bindPhotos(frames);
}

// One accessible dialog for the current product or the gallery.
const dialog = document.querySelector('.xfs-photo-dialog');
const title = dialog.querySelector('.xfs-photo-title');
const close = dialog.querySelector('.xfs-photo-close');
const counter = dialog.querySelector('output');
const stage = dialog.querySelector('.photo-stage');
const image = stage.querySelector('img');
let collection = [], index=0, origin;
function resetZoom() {
  stage.setAttribute('aria-pressed','false');
  stage.style.removeProperty('--x');
  stage.style.removeProperty('--y');
}
function showPhoto(step=0) {
  resetZoom();
  index=(index+step+collection.length)%collection.length;
  const link=collection[index];
  title.textContent=image.alt=link.dataset.photo;
  image.src=link.href;
  counter.textContent=(index+1)+' / '+collection.length;
  if (!reduce.matches) image.animate([{opacity:.45},{opacity:1}],{duration:220});
}
function bindPhotos(group) {
  group.forEach((link,i)=>link.addEventListener('click',event=>{
    if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || !dialog.showModal) return;
    event.preventDefault();
    collection=group;
    dialog.querySelectorAll('[data-prev],[data-next]').forEach(button=>button.hidden=group.length===1);
    index=i;
    origin=link;
    showPhoto();
    dialog.showModal();
    close.focus({preventScroll:true});
  }));
}
stage.addEventListener('click',event=>{
  if (stage.getAttribute('aria-pressed')==='true') return resetZoom();
  if (event.detail) point(stage,event);
  stage.setAttribute('aria-pressed','true');
});
stage.addEventListener('pointermove',event=>{
  if (stage.getAttribute('aria-pressed')==='true') point(stage,event);
});
swipe(stage,showPhoto,()=>collection.length>1 && stage.getAttribute('aria-pressed')!=='true');
dialog.querySelector('[data-prev]').addEventListener('click',()=>showPhoto(-1));
dialog.querySelector('[data-next]').addEventListener('click',()=>showPhoto(1));
dialog.addEventListener('keydown',event=>{
  if (collection.length>1 && (event.key==='ArrowLeft' || event.key==='ArrowRight')) {
    event.preventDefault();
    showPhoto(event.key==='ArrowLeft'?-1:1);
  }
});
dialog.addEventListener('click',event=>{
  if (event.target!==dialog) return;
  const r=dialog.getBoundingClientRect();
  if (event.clientX<r.left || event.clientY<r.top || event.clientX>r.right || event.clientY>r.bottom) dialog.close();
});
close.addEventListener('click',()=>dialog.close());
dialog.addEventListener('close',()=>{image.removeAttribute('src');origin?.focus({preventScroll:true})});
document.querySelectorAll('[data-specimen]').forEach(setupSpecimen);
document.querySelectorAll('[data-gallery]').forEach(gallery=>{
  const photos = [...gallery.querySelectorAll('[data-photo]')];
  const buttons = [...gallery.querySelectorAll('[data-view]')];
  bindPhotos(photos);
  buttons.forEach(button=>button.addEventListener('click',()=>{
    if (gallery.dataset.mode===button.dataset.view) return;
    gallery.dataset.mode=button.dataset.view;
    buttons.forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
    const studio=gallery.dataset.mode==='studio';
    for (const link of photos) {
      const img=link.querySelector('img');
      const data=link.dataset;
      link.href=studio ? data.studio+'.webp' : data.original;
      img.src=studio ? data.studio+'-480.webp' : data.original;
      img.alt=data.photo=data.name+' · '+button.textContent;
    }
  }));
});
