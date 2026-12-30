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
  {
    name: 'Retrieval-Augmented Generation for Enhanced AI Outputs',
    credentialUrl: 'https://www.credly.com/badges/e32b4ca4-d053-441c-a1d4-ea8497888752/print',
    resourceUrl: 'https://docs.google.com/presentation/d/1bKDFupuofhkSI4kBaVLfVzAgZaOe6p8f/edit?usp=drive_link&ouid=107009869314668759293&rtpof=true&sd=true',
    resourceLabel: 'Open presentation slides',
    narrated: false
  },
  {
    name: 'Make Agentic AI Work for You',
    credentialUrl: 'https://www.credly.com/badges/0501a534-863a-46a9-8aa9-853ac5580726/print',
    resourceUrl: 'https://drive.google.com/file/d/1fMmFErxQqh2M9nuzG5yDpCt3utk8_xU-/view?usp=drive_link',
    resourceLabel: 'Watch presentation video',
    narrated: true
  },
  {
    name: 'Getting Started with Generative AI',
    credentialUrl: 'https://www.credly.com/badges/1b2a408a-e1a8-4f69-b772-06a0ed073726/print',
    resourceUrl: 'https://drive.google.com/file/d/1cuX2sXEyWkj2PFhfyQMBFncnyeUtVwNW/view?usp=drive_link',
    resourceLabel: 'Watch presentation video',
    narrated: true
  },
  {
    name: 'Generative AI Essentials: Using LLMs to Work with Data',
    credentialUrl: 'https://www.credly.com/badges/e576e450-9a6d-4bbb-85f3-fa14cd5eee31/print',
    resourceUrl: 'https://drive.google.com/file/d/1D_kyEEmXPVTV4un3_YQ35lnfRff_k-qY/view?usp=drive_link',
    resourceLabel: 'Watch presentation video',
    narrated: true
  },
  {
    name: 'Explore Emerging Tech',
    credentialUrl: 'https://www.credly.com/badges/fad24404-4a3d-4018-8133-fe871f5b8263/print',
    resourceUrl: 'https://drive.google.com/file/d/1LLE8m7B-PVUPhME6Fzvu04OQv_R9g9ix/view?usp=drive_link',
    resourceLabel: 'Watch presentation video',
    narrated: true
  },
  {
    name: 'Craft Precise Prompts for AI Models',
    credentialUrl: 'https://www.credly.com/badges/af928ea7-63f6-49d9-9c6d-8a3460d97943/print',
    resourceUrl: 'https://drive.google.com/file/d/1Nk0t_z0N6ASKZOXBx_Q2Fgd-STdxeHgu/view?usp=drive_link',
    resourceLabel: 'Watch presentation video',
    narrated: true
  },
  {
    name: 'Artificial Intelligence Fundamentals',
    credentialUrl: 'https://www.credly.com/badges/25aafb94-1bed-4b9c-9c51-8404d1d01491',
    resourceUrl: 'https://drive.google.com/file/d/1qKTLbxiJwL18UBvIthTaXG8UJchXiZey/view?usp=drive_link',
    resourceLabel: 'Watch presentation video',
    narrated: true
  },
  {
    name: 'AI Literacy',
    credentialUrl: 'https://www.credly.com/badges/af1f12e3-5e07-40b3-bf76-7a3e4dd64cad/print',
    resourceUrl: 'https://drive.google.com/file/d/1fiEwsLavUtGXraO4tvt7zVqgXRXxRQT5/view?usp=sharing',
    resourceLabel: 'Watch presentation video',
    narrated: true
  },
  {
    name: 'AI Fundamentals: Language and Vision in AI',
    credentialUrl: 'https://www.credly.com/badges/2ec5b288-f13b-4f34-8947-9f30362ea282/print',
    resourceUrl: 'https://docs.google.com/presentation/d/1ycBL-EEmnimeiqHKVUv_mhYK8giPkruj/edit?usp=drive_link&ouid=107009869314668759293&rtpof=true&sd=true',
    resourceLabel: 'Open presentation slides',
    narrated: false
  },
  {
    name: 'AI-Enabled Applications for Customer Service',
    credentialUrl: 'https://www.credly.com/badges/fda30bd7-040b-4a1d-b6ae-d72fd4984827/print',
    resourceUrl: 'https://drive.google.com/file/d/1Kgb55fNj-_vnLUN97m3IDXjyXqB-9wUg/view?usp=drive_link',
    resourceLabel: 'Watch presentation video',
    narrated: true
  },
  {
    name: 'AI Fundamentals: Foundations for Understanding AI',
    credentialUrl: 'https://www.credly.com/badges/cf46a668-0ae7-430e-ab1a-fcd9ce522008/print',
    resourceUrl: 'https://drive.google.com/file/d/1BW2AZ6giIw5y1v3xHjTXTJZqEPbaR1l4/view?usp=drive_link',
    resourceLabel: 'Watch presentation video',
    narrated: true
  }
];

certifications.forEach(({ name, credentialUrl, resourceUrl, resourceLabel, narrated }, index) => {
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
  narration.textContent = narrated
    ? 'Presentation · Narrated'
    : 'Presentation · No narration';

  const actions = document.createElement('div');
  actions.className = 'cert-actions';

  const credentialLink = document.createElement('a');
  credentialLink.href = credentialUrl;
  credentialLink.target = '_blank';
  credentialLink.rel = 'noopener noreferrer';
  credentialLink.textContent = 'Verify on Credly';

  const presentationLink = document.createElement('a');
  presentationLink.href = resourceUrl;
  presentationLink.target = '_blank';
  presentationLink.rel = 'noopener noreferrer';
  presentationLink.textContent = resourceLabel;

  const pptLink = document.createElement('a');
  pptLink.href = 'assets/combined-11-course-ibm-presentation.pptx';
  pptLink.download = '';
  pptLink.textContent = 'Presentation PPT';

  actions.append(credentialLink, presentationLink, pptLink);
  article.append(meta, heading, issuer, narration, actions);

  certGrid.appendChild(article);
});

// Combined video containing all 11 presentations
const combinedVideoNote = document.createElement('p');
combinedVideoNote.className = 'asset-note';
combinedVideoNote.append('You can also watch the ');

const combinedVideoLink = document.createElement('a');
combinedVideoLink.href = 'https://drive.google.com/file/d/1UsYcnYkoEW9bpNPPfw1W0Xss-mqpW85Q/view?usp=drive_link';
combinedVideoLink.target = '_blank';
combinedVideoLink.rel = 'noopener noreferrer';
combinedVideoLink.textContent = 'combined video of all 11 IBM presentations';

combinedVideoNote.append(combinedVideoLink, '.');
certGrid.after(combinedVideoNote);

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
