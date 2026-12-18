const menu = document.querySelector('.menu-toggle');
const mobileNav = document.querySelector('#mobile-nav');
menu.addEventListener('click', () => {
 const open = menu.getAttribute('aria-expanded') !== 'true';
 menu.setAttribute('aria-expanded', String(open));
 menu.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
 mobileNav.hidden = !open;
});
mobileNav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
 mobileNav.hidden = true; menu.setAttribute('aria-expanded', 'false'); menu.setAttribute('aria-label', 'Open navigation');
}));
document.addEventListener('keydown', event => {
 if(event.key === 'Escape' && !mobileNav.hidden) { mobileNav.hidden = true; menu.setAttribute('aria-expanded','false'); menu.setAttribute('aria-label','Open navigation'); menu.focus(); }
});
document.querySelectorAll('.filter').forEach(button => button.addEventListener('click', () => {
 document.querySelectorAll('.filter').forEach(other => { other.classList.toggle('active',other === button); other.setAttribute('aria-pressed',String(other === button)); });
 let count=0;
 document.querySelectorAll('.work-card').forEach(card => { card.hidden = button.dataset.filter !== 'all' && card.dataset.category !== button.dataset.filter; if(!card.hidden) count++; });
 document.querySelector('#portfolio-status').textContent = `${count} portfolio ${count===1?'photo':'photos'} shown`;
}));
document.querySelector('#year').textContent = new Date().getFullYear();
const booking = window.SELENA_CONFIG?.bookingUrl;
if (booking) {
 try {
  const url = new URL(booking);
  if (url.protocol === 'https:' && url.hostname === 'cal.com' && url.pathname !== '/') {
   const frame = document.querySelector('#cal-booking iframe'); frame.src = url.href;
   document.querySelector('#cal-booking').hidden = false;
   document.querySelector('#booking-note').textContent = 'Choose an available appointment below. Availability is managed by Selena.';
  }
 } catch { /* Keep existing contact options when configuration is invalid. */ }
}
