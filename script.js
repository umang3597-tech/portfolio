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
const certifications = [
  ['AI Fundamentals: Foundations for Understanding AI', 'https://www.credly.com/earner/earned/share/cf46a668-0ae7-430e-ab1a-fcd9ce522008'],
  ['AI-Enabled Applications for Customer Service', 'https://www.credly.com/earner/earned/share/fda30bd7-040b-4a1d-b6ae-d72fd4984827'],
  ['AI Fundamentals: Language and Vision in AI', 'https://www.credly.com/earner/earned/share/2ec5b288-f13b-4f34-8947-9f30362ea282'],
  ['AI Literacy', 'https://www.credly.com/earner/earned/share/af1f12e3-5e07-40b3-bf76-7a3e4dd64cad'],
  ['Artificial Intelligence Fundamentals', 'https://www.credly.com/earner/earned/share/25aafb94-1bed-4b9c-9c51-8404d1d01491'],
  ['Craft Precise Prompts for AI Models', 'https://www.credly.com/earner/earned/share/af928ea7-63f6-49d9-9c6d-8a3460d97943'],
  ['Explore Emerging Tech', 'https://www.credly.com/earner/earned/share/fad24404-4a3d-4018-8133-fe871f5b8263'],
  ['Generative AI Essentials: Using LLMs to Work with Data', 'https://www.credly.com/earner/earned/share/e576e450-9a6d-4bbb-85f3-fa14cd5eee31'],
  ['Getting Started with Generative AI', 'https://www.credly.com/earner/earned/share/1b2a408a-e1a8-4f69-b772-06a0ed073726'],
  ['Make Agentic AI Work for You', 'https://www.credly.com/earner/earned/share/0501a534-863a-46a9-8aa9-853ac5580726'],
  ['Retrieval-Augmented Generation for Enhanced AI Outputs', 'https://www.credly.com/earner/earned/share/e32b4ca4-d053-441c-a1d4-ea8497888752']
];


const nonNarratedPresentations = new Set([
  'AI Fundamentals: Language and Vision in AI',
  'Retrieval-Augmented Generation for Enhanced AI Outputs'
]);

certifications.forEach(([name, credentialUrl], index) => {
  const article = document.createElement('article');
  article.className = 'cert-card verified';

  const meta = document.createElement('div');
  meta.className = 'cert-meta';

  const number = document.createElement('span');
  number.textContent = String(index + 1).padStart(2, '0');

  const issuerLabel = document.createElement('span');
  issuerLabel.textContent = 'IBM';

  meta.append(number, issuerLabel);

  const heading = document.createElement('h3');
  heading.textContent = name;

  const issuer = document.createElement('p');
  issuer.textContent = 'IBM SkillsBuild';

  const narration = document.createElement('p');
  narration.className = 'cert-narration';
  narration.textContent = nonNarratedPresentations.has(name)
    ? 'Presentation · No narration'
    : 'Presentation · Narrated';

  const actions = document.createElement('div');
  actions.className = 'cert-actions';

  const credentialLink = document.createElement('a');
  credentialLink.href = credentialUrl;
  credentialLink.target = '_blank';
  credentialLink.rel = 'noopener noreferrer';
  credentialLink.textContent = 'Verify on Credly';

  const presentationLink = document.createElement('a');
  presentationLink.href = 'assets/combined-11-course-ibm-presentation.pptx';
  presentationLink.download = '';
  presentationLink.textContent = 'Presentation PPT';

  actions.append(credentialLink, presentationLink);
  article.append(meta, heading, issuer, narration, actions);

  certGrid.appendChild(article);
});

const introDialog = document.querySelector('#intro-dialog');
const introAudio = document.querySelector('#intro-audio');
const introAudioStatus = document.querySelector('#intro-audio-status');
document.querySelector('#intro-button').addEventListener('click', () => {
  introDialog.showModal();
  introAudio.play().catch(() => {
    introAudioStatus.textContent = 'Playback did not start. Press play on the audio controls.';
  });
});
introAudio.addEventListener('error', () => {
  introAudioStatus.textContent = 'Audio could not be loaded. Check that the file is available.';
});
introAudio.addEventListener('canplay', () => {
  introAudioStatus.textContent = 'Audio introduction by Umang Shandilya';
});
introDialog.addEventListener('close', () => {
  introAudio.pause();
  introAudio.currentTime = 0;
});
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
