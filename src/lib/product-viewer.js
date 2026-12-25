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
function bindPhotos(group, getCollection = () => group) {
  group.forEach(link=>link.addEventListener('click',event=>{
    if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || !dialog.showModal) return;
    event.preventDefault();
    collection=getCollection(link);
    dialog.querySelectorAll('[data-prev],[data-next]').forEach(button=>button.hidden=collection.length===1);
    index=collection.indexOf(link);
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
  const all = selector=>[...gallery.querySelectorAll(selector)];
  const photos = all('.pigment, .tile');
  const sources = all('[data-view]');
  const colors = all('[data-color]');
  const slides = all('.pigment');
  const tiles = all('[data-group]');
  const filters = all('[data-filter]');
  const mosaic = gallery.querySelector('.mosaic');
  const number = gallery.querySelector('[data-number]');
  let current=0;
  const pressed = (buttons,selected)=>buttons.forEach(b=>b.setAttribute('aria-pressed',String(b===selected)));

  // The full gallery stays in the viewer until a specific application is selected.
  bindPhotos(photos,link=>link.dataset.group && mosaic.dataset.category!=='all'
    ? tiles.filter(tile=>!tile.hidden) : photos);

  const palette = gallery.querySelector('.palette');
  const network = gallery.querySelector('.network');
  const routes = all('.network g');
  const examples = all('[data-example]');
  bindPhotos(examples);
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry])=>palette.toggleAttribute('data-visible',entry.isIntersecting)).observe(palette);
  }
  function highlight(index) {
    network.toggleAttribute('data-active',index>=0);
    routes.forEach((route,i)=>route.toggleAttribute('data-lit',i===index));
  }
  examples.forEach((link,i)=>{
    link.addEventListener('pointerenter',()=>highlight(i));
    link.addEventListener('pointerleave',()=>highlight(-1));
    link.addEventListener('focus',()=>highlight(i));
    link.addEventListener('blur',()=>highlight(-1));
  });
  function pulse() {
    if (!reduce.matches) network.getAnimations?.({subtree:true}).forEach(effect=>effect.currentTime=0);
  }
  gallery.querySelector('.showcase').addEventListener('pointerenter',pulse);
  function connect(slide) {
    const uses=JSON.parse(slide.dataset.uses);
    palette.style.setProperty('--accent',slide.dataset.accent);
    examples.forEach((link,i)=>{
      const [file,name]=uses[i];
      const sample=tiles.find(tile=>tile.dataset.studio.endsWith('/'+file));
      const url=sample?.dataset.studio || '/images/products/examples/'+file;
      link.href=url+'.webp';
      link.dataset.photo=name+' · '+sources[0].textContent;
      link.querySelector('img').src=url+'-480.webp';
      link.querySelector('span').textContent=name;
      if (!reduce.matches) link.animate([{opacity:.4,transform:'translateY(-6px)'},{opacity:1,transform:'none'}],
        {duration:320,delay:i*65,fill:'backwards'});
    });
    pulse();
  }
  function selectColor(index) {
    const next=(index+slides.length)%slides.length;
    if (current===next) return;
    slides[current].hidden=true;
    current=next;
    const slide=slides[current];
    slide.hidden=false;
    connect(slide);
    number.textContent=String(current+1).padStart(2,'0');
    pressed(colors,colors[current]);
    if (reduce.matches) return;
    const timing={duration:500,easing:'cubic-bezier(.22,.75,.25,1)'};
    slide.animate([{opacity:.5},{opacity:1}],timing);
    slide.querySelector('.copy').animate([{transform:'translateY(14px)',opacity:0},{transform:'none',opacity:1}],timing);
  }
  colors.forEach((button,i)=>{
    let preview;
    button.addEventListener('pointerenter',event=>{
      if (event.pointerType==='mouse' && fine.matches && !dialog.open) {
        preview=setTimeout(()=>selectColor(i),130);
      }
    });
    button.addEventListener('pointerleave',()=>clearTimeout(preview));
    button.addEventListener('click',()=>selectColor(i));
    button.addEventListener('keydown',event=>{
      if (!['ArrowLeft','ArrowRight','Home','End'].includes(event.key)) return;
      event.preventDefault();
      if (event.key==='Home') selectColor(0);
      else if (event.key==='End') selectColor(colors.length-1);
      else selectColor(i+(event.key==='ArrowLeft'?-1:1));
      colors[current].focus({preventScroll:true});
    });
  });
  all('[data-step]').forEach(button=>button.addEventListener('click',()=>selectColor(current+Number(button.dataset.step))));
  swipe(gallery.querySelector('.showcase'),step=>selectColor(current+step));

  sources.forEach(button=>button.addEventListener('click',()=>{
    if (gallery.dataset.mode===button.dataset.view) return;
    gallery.dataset.mode=button.dataset.view;
    pressed(sources,button);
    const studio=gallery.dataset.mode==='studio';
    photos.forEach((link,i)=>{
      const img=link.querySelector('img');
      const data=link.dataset;
      link.href=studio ? data.studio+'.webp' : data.original;
      const thumb=studio ? data.studio+'-480.webp' : data.original;
      data.photo=data.name+' · '+button.textContent;
      if (data.group) {
        img.src=thumb;
        img.alt=data.photo;
      } else {
        img.src=link.href;
        colors[i].querySelector('img').src=thumb;
      }
    });
  }));

  filters.forEach(button=>button.addEventListener('click',()=>{
    const category=button.dataset.filter;
    if (category===mosaic.dataset.category) return;
    pressed(filters,button);
    mosaic.dataset.category=category;
    for (const tile of tiles) tile.hidden=category!=='all' && tile.dataset.group!==category;
    if (!reduce.matches) tiles.filter(tile=>!tile.hidden).forEach((tile,i)=>{
      tile.animate([{opacity:.45,transform:'translateY(12px)'},{opacity:1,transform:'none'}],
        {duration:330,delay:i*26,easing:'ease-out',fill:'backwards'});
    });
  }));
  gallery.setAttribute('data-ready','');
});
