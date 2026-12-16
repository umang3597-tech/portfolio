const menuToggle = document.querySelector('.menu-toggle');
const mainNav = document.querySelector('.main-nav');

menuToggle.addEventListener('click', () => {
  const isOpen = mainNav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
});

mainNav.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    mainNav.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
  });
});

const sections = [...document.querySelectorAll('main section[id]')];
const navLinks = [...mainNav.querySelectorAll('a')];

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    navLinks.forEach((link) => {
      link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`);
    });
  });
}, { rootMargin: '-35% 0px -55%', threshold: 0 });

sections.forEach((section) => observer.observe(section));

const certGrid = document.querySelector('#cert-grid');
const certTemplate = document.querySelector('#cert-placeholder-template');
const names = [
  'AI Literacy',
  'AI-Enabled Applications for Customer Service',
  'Artificial Intelligence Fundamentals',
  'Craft Precise Prompts for AI Models',
  'Explore Emerging Tech',
  'Generative AI Essentials: Using LLMs with Data',
  'Getting Started with Generative AI',
  'Make Agentic AI Work for You',
  'Retrieval-Augmented Generation for Enhanced AI'
];

names.forEach((name, index) => {
  const card = certTemplate.content.cloneNode(true);
  const article = card.querySelector('article');
  article.querySelector('.cert-meta span').textContent = String(index + 3).padStart(2, '0');
  article.querySelector('.cert-actions').innerHTML = '<span>Certificate pending</span><a href="assets/combined-11-course-ibm-presentation.pptx" download>Presentation PPT</a><span>Recording pending</span>';
  article.querySelector('h3').textContent = name;
  certGrid.appendChild(card);
});

const introDialog = document.querySelector('#intro-dialog');
document.querySelector('#intro-button').addEventListener('click', () => introDialog.showModal());
document.querySelector('.dialog-close').addEventListener('click', () => introDialog.close());
introDialog.addEventListener('click', (event) => {
  if (event.target === introDialog) introDialog.close();
});

const contactForm = document.querySelector('#contact-form');
contactForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const name = String(contactForm.elements.namedItem('name')?.value ?? '');
  const email = String(contactForm.elements.namedItem('email')?.value ?? '');
  const message = String(contactForm.elements.namedItem('message')?.value ?? '');
  const subject = encodeURIComponent(`Portfolio enquiry from ${name}`);
  const body = encodeURIComponent(`${message}\n\nFrom: ${name} (${email})`);
  window.location.href = `mailto:umang.3597@gmail.com?subject=${subject}&body=${body}`;
});
