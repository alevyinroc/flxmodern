(() => {
  const btn = document.getElementById('theme-toggle');
  const root = document.documentElement;
  const key = 'flxmodern-color-mode';

  // The starting mode is set by partials/color-mode.html
  function apply(dark){
    document.body.classList.toggle('dark', dark);
    document.body.classList.toggle('light', !dark);
    sync();
  }

  // Tell screen readers which way the switch is set
  function sync(){
    if(btn) btn.setAttribute('aria-checked', document.body.classList.contains('dark'));
  }

  // Only a click is remembered, so visitors who never click follow their device
  function toggle(){
    const dark = !document.body.classList.contains('dark');
    apply(dark);
    localStorage.setItem(key, dark ? 'dark' : 'light');
  }

  sync();
  if(btn) btn.addEventListener('click', toggle);

  // Follow the device if it changes while the page is open
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change', e => {
    if(!localStorage.getItem(key)) apply(e.matches);
  });

  // Narrow screens show the site menu behind a "Menu" button
  const header = document.querySelector('.site-header');
  const menuBtn = document.getElementById('menu-toggle');
  if(header && menuBtn){
    header.classList.add('menu-ready');
    menuBtn.addEventListener('click', () => {
      menuBtn.setAttribute('aria-expanded', header.classList.toggle('menu-open'));
    });
  }

  // Publish the header's height, which changes with screen width and the menu
  if(header){
    const measure = () => document.documentElement.style.setProperty('--header-height', header.offsetHeight + 'px');
    new ResizeObserver(measure).observe(header);
    measure();
  }

  // Shrink the header once scrolled (the styles only apply on narrow screens).
  // The two thresholds are far apart so that the change in height can't make
  // it flip back and forth.
  if(header){
    const shrink = () => {
      if(window.scrollY > 160) header.classList.add('compact');
      else if(window.scrollY < 10) header.classList.remove('compact');
    };
    window.addEventListener('scroll', shrink, {passive: true});
    shrink();
  }

  // Offer a way back once the reader is well down the page
  const toTop = document.getElementById('to-top');
  if(toTop){
    const update = () => { toTop.hidden = window.scrollY < 400; };
    window.addEventListener('scroll', update, {passive: true});
    update();
    toTop.addEventListener('click', () => {
      const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({top: 0, behavior: calm ? 'auto' : 'smooth'});
    });
  }

  // Make subheadings clickable anchors
  document.querySelectorAll('.post-content h2[id], .post-content h3[id], .post-content h4[id]').forEach(heading => {
    heading.addEventListener('click', () => {
      window.location.hash = heading.id;
    });
  });

  // Manage sidebar TOC: open on desktop, collapse on small screens,
  // and move the TOC into the post above content on mobile.
  function adjustSidebarToc(){
    const tocs = document.querySelectorAll('details.widget-toc');
    const isDesktop = window.innerWidth > 900;
    const mainPost = document.querySelector('.main-column .post');
    const sidebar = document.querySelector('.sidebar');

    tocs.forEach(d => {
      // open/close so desktop shows it, mobile collapses
      d.open = isDesktop;

      if(!mainPost || !sidebar) return;

      if(!isDesktop){
        // move into the post (before .post-content) on mobile
        if(!d._origParent){
          d._origParent = d.parentNode;
          d._origNext = d.nextElementSibling || null;
        }
        if(!mainPost.contains(d)){
          const postContent = mainPost.querySelector('.post-content');
          if(postContent) mainPost.insertBefore(d, postContent);
          else mainPost.insertBefore(d, mainPost.firstChild);
          d._moved = true;
        }
      } else {
        // move back to original sidebar location on desktop
        if(d._moved){
          if(d._origParent){
            if(d._origNext) d._origParent.insertBefore(d, d._origNext);
            else d._origParent.appendChild(d);
          } else if(sidebar){
            sidebar.insertBefore(d, sidebar.firstChild);
          }
          d._moved = false;
        } else {
          // ensure it's in the sidebar
          if(sidebar && !sidebar.contains(d)) sidebar.insertBefore(d, sidebar.firstChild);
        }
      }
    });
  }

  adjustSidebarToc();
  window.addEventListener('resize', adjustSidebarToc);

  // Line the top of the sidebar up with the first post box. On list pages a
  // heading and date sit above that box, and their height varies.
  function alignSidebar(){
    const area = document.querySelector('.content-area');
    const sidebar = document.querySelector('.sidebar');
    const firstBox = document.querySelector('.main-column .post-item, .main-column .post');
    if(!area || !sidebar) return;
    const offset = (window.innerWidth > 900 && firstBox)
      ? firstBox.getBoundingClientRect().top - area.getBoundingClientRect().top
      : 0;
    sidebar.style.marginTop = offset + 'px';
  }

  alignSidebar();
  window.addEventListener('load', alignSidebar);
  window.addEventListener('resize', alignSidebar);
})();

