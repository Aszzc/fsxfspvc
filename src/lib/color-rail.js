// Keep one accessible set of controls. Only the edge that crosses the seam
// needs a temporary, non-interactive copy during the slide.
export function setupColorRail({ palette, colors, reduce, fine, swipe, selectColor, prepareNext }) {
  const track = palette.querySelector('.colors');
  const toggle = palette.querySelector('[data-rotate]');
  const details = palette.closest('details');
  const length = colors.length;
  const wrap = n => (n + length) % length;
  const delay = 2800;
  const progress = palette.querySelector('.cycle-progress');
  let countdown;
  let first = 0, current = 0;
  let paused = reduce.matches;
  let hovering = false, touching = false, keyboard = false;
  let visible = false, timer, preview, animation;

  function slots() {
    return Number(getComputedStyle(track).getPropertyValue('--slots')) || length;
  }

  function finishMotion() {
    animation?.cancel();
    animation = null;
    track.querySelector('[data-ghost]')?.remove();
  }

  function position(start, direction = 0) {
    finishMotion();
    if (start === first) return;
    first = start;
    colors.forEach((button,i) => button.style.order = wrap(i - first));
    if (!direction || reduce.matches || !track.animate) return;

    const count = slots();
    const step = 100 / count;
    if (direction > 0 || count === length) {
      const ghost = colors[wrap(first - (direction > 0 ? 1 : 0))].cloneNode(true);
      ghost.removeAttribute('data-color');
      ghost.setAttribute('aria-hidden','true');
      ghost.setAttribute('data-ghost','');
      ghost.inert = true;
      ghost.tabIndex = -1;
      ghost.style.left = direction > 0 ? -step+'%' : '100%';
      track.append(ghost);
    }
    animation = track.animate(
      [{ transform:'translateX('+direction*step+'%)' }, { transform:'translateX(0)' }],
      { duration:580, easing:'cubic-bezier(.2,.82,.24,1)' }
    );
    animation.onfinish = finishMotion;
  }

  function keepInView() {
    const count = slots();
    if (wrap(current - first) >= count) position(current);
  }

  function choose(index, direction = 0) {
    clearTimeout(preview);
    current = wrap(index);
    if (direction) position(wrap(first + direction), direction);
    else keepInView();
    colors.forEach((button,i) => button.tabIndex = current === i ? 0 : -1);
    selectColor(current, direction);
    schedule();
  }

  function schedule() {
    clearTimeout(timer);
    countdown?.cancel();
    const running = visible && !paused && !hovering && !touching && !keyboard
      && !document.hidden && details.open && !document.querySelector('dialog[open]');
    palette.toggleAttribute('data-running',running);
    for (const el of palette.querySelectorAll('.showcase,.outcomes')) {
      el.setAttribute('aria-live',running ? 'off' : 'polite');
    }
    if (!running) return;
    prepareNext();
    if (!reduce.matches) {
      countdown = progress.animate([{transform:'scaleX(0)'},{transform:'scaleX(1)'}],delay);
    }
    timer = setTimeout(() => choose(current+1,1),delay);
  }

  function setPaused(value) {
    paused = value;
    toggle.toggleAttribute('data-paused',paused);
    const label = paused ? toggle.dataset.play : toggle.dataset.pause;
    toggle.title = label;
    toggle.setAttribute('aria-label',label);
    schedule();
  }

  colors.forEach((button,i) => {
    button.tabIndex = i === 0 ? 0 : -1;
    button.addEventListener('pointerenter',event=>{
      if (event.pointerType==='mouse' && fine.matches && !animation) {
        clearTimeout(preview);
        preview = setTimeout(()=>choose(i),140);
      }
    });
    button.addEventListener('pointerleave',()=>clearTimeout(preview));
    button.addEventListener('click',()=>choose(i));
    button.addEventListener('keydown',event=>{
      if (!['ArrowLeft','ArrowRight','Home','End'].includes(event.key)) return;
      event.preventDefault();
      if (event.key==='Home') choose(0);
      else if (event.key==='End') choose(length-1);
      else {
        const step = event.key==='ArrowLeft' ? -1 : 1;
        const next = wrap(i+step);
        choose(next, wrap(next-first)>=slots() ? step : 0);
      }
      colors[current].focus({preventScroll:true});
    });
  });

  const advance = step => choose(current + step, step);
  palette.querySelectorAll('[data-step]').forEach(button=>{
    button.addEventListener('click',()=>advance(Number(button.dataset.step)));
  });
  swipe(palette.querySelector('.showcase'),advance);
  swipe(track,advance);
  toggle.addEventListener('click',()=>setPaused(!paused));
  palette.addEventListener('pointerenter',event=>{
    if (event.pointerType==='mouse') { hovering = true; schedule(); }
  });
  palette.addEventListener('pointerleave',()=>{ hovering = false; schedule(); });
  palette.addEventListener('pointerdown',event=>{
    if (event.pointerType!=='mouse') { touching = true; schedule(); }
  });
  for (const type of ['pointerup','pointercancel']) {
    window.addEventListener(type,()=>{ if (touching) { touching=false; schedule(); } });
  }
  palette.addEventListener('focusin',event=>{
    keyboard = event.target!==toggle && event.target.matches(':focus-visible');
    schedule();
  });
  palette.addEventListener('focusout',()=>{ keyboard=false; schedule(); });
  reduce.addEventListener('change',()=>setPaused(reduce.matches));
  details.addEventListener('toggle',schedule);
  document.addEventListener('visibilitychange',schedule);
  const dialogs = new MutationObserver(schedule);
  document.querySelectorAll('dialog').forEach(el=>dialogs.observe(el,{attributes:true,attributeFilter:['open']}));
  new ResizeObserver(keepInView).observe(track);
  new IntersectionObserver(([entry])=>{
    visible = entry.isIntersecting && entry.intersectionRatio>=.25;
    palette.toggleAttribute('data-visible',visible);
    schedule();
  },{threshold:[0,.25]}).observe(palette);
  setPaused(paused);
}
