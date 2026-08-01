// ============================================
// TYPED HEADLINE IN THE CODE EDITOR
// Edit this string to change what "availability" types out.
// ============================================
const typedTarget = document.getElementById('typedText');
const wordsToType = ['"open"', '"open"']; // repeats, edit as needed

function typeLoop(el, text, i = 0){
  if(!el) return;
  if(i <= text.length){
    el.textContent = text.slice(0, i);
    setTimeout(() => typeLoop(el, text, i + 1), 65);
  } else {
    setTimeout(() => eraseLoop(el, text), 2200);
  }
}

function eraseLoop(el, text, i = text.length){
  if(i >= 0){
    el.textContent = text.slice(0, i);
    setTimeout(() => eraseLoop(el, text, i - 1), 35);
  } else {
    setTimeout(() => typeLoop(el, text), 400);
  }
}

if(typedTarget){
  typeLoop(typedTarget, '"open"');
}

// ============================================
// MOBILE NAV TOGGLE
// ============================================
const navToggle = document.getElementById('navToggle');
const mainNav = document.getElementById('mainNav');

if(navToggle && mainNav){
  navToggle.addEventListener('click', () => {
    const isOpen = mainNav.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', isOpen);
  });

  // close menu after tapping a link (mobile)
  mainNav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      mainNav.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

// ============================================
// SCROLL REVEAL
// ============================================
const revealEls = document.querySelectorAll('.reveal');

if('IntersectionObserver' in window){
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if(entry.isIntersecting){
        entry.target.classList.add('in-view');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  revealEls.forEach(el => observer.observe(el));
} else {
  // fallback: just show everything
  revealEls.forEach(el => el.classList.add('in-view'));
}

// ============================================
// CONTACT FORM (front-end only — wire up to a
// backend or a service like Formspree to actually send)
// ============================================
const contactForm = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');

if(contactForm){
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('name').value.trim();
    if(!name){
      formStatus.textContent = 'Please fill in your name.';
      return;
    }

    formStatus.textContent = `Thanks, ${name.split(' ')[0]} — message received. I'll reply within a day.`;
    contactForm.reset();
  });
}

// ============================================
// FOOTER YEAR
// ============================================
const yearEl = document.getElementById('year');
if(yearEl){
  yearEl.textContent = new Date().getFullYear();
}
