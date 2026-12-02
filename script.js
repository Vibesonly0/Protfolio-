const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

if (menuToggle && navLinks) {
  menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
  });

  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('active');
    });
  });
}

// Animated Typing Role Text
const typedRole = document.getElementById('typedRole');
if (typedRole) {
  const roles = [
    'Software Engineer',
    'Full-Stack Web Developer',
    'Digital Marketing Specialist',
    'Graphics & Template Designer'
  ];
  let roleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  function typeLoop() {
    const current = roles[roleIndex];
    if (isDeleting) {
      charIndex--;
      typedRole.textContent = current.substring(0, charIndex);
    } else {
      charIndex++;
      typedRole.textContent = current.substring(0, charIndex);
    }

    let delay = isDeleting ? 45 : 85;
    if (!isDeleting && charIndex === current.length) {
      delay = 1600;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      delay = 350;
    }
    setTimeout(typeLoop, delay);
  }

  typeLoop();
}

// About Me Interactive Tabs
document.querySelectorAll('.about-tab-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.about-tab-btn').forEach((b) => b.classList.remove('active'));
    document.querySelectorAll('.about-tab-panel').forEach((p) => p.classList.remove('active'));
    btn.classList.add('active');
    const panel = document.getElementById(`tab-${btn.dataset.tab}`);
    if (panel) panel.classList.add('active');
  });
});

// Project Details Modal
const projectData = {
  emotion: {
    cat: 'AI & Database App',
    title: 'Emotion-Based Music Player',
    desc: 'An intelligent desktop music player that detects user mood/emotion and recommends matching playlists stored in a structured MySQL database.',
    highlights: [
      'Automated mood-based track filtering and playback',
      'Structured MySQL database for songs, moods, and user playlists',
      'Clean Python-powered interface and audio playback control'
    ],
    tech: ['Python', 'MySQL']
  },
  healthhub: {
    cat: 'Healthcare Platform',
    title: 'Health-Hub App',
    desc: 'A healthcare-focused web and application platform designed to organize health resources, patient tips, and user interactions cleanly.',
    highlights: [
      'Responsive HTML5 & CSS3 user interface',
      'Java backend logic for structured health resource management',
      'User-friendly navigation for quick health information access'
    ],
    tech: ['HTML5', 'CSS3', 'Java']
  },
  hostelvoice: {
    cat: 'Full-Stack Web App',
    title: 'HostelVoice',
    desc: 'A modern hostel management and student feedback platform built with a full-stack architecture and responsive UI.',
    highlights: [
      'Interactive frontend built with React.js and Next.js',
      'Student complaint, feedback, and hostel notice management',
      'Java backend integration with clean HTML/CSS styling'
    ],
    tech: ['React.js', 'Next.js', 'Java', 'HTML/CSS']
  },
  hangman: {
    cat: 'Desktop Game',
    title: 'Python Hangman Game',
    desc: 'An interactive word-guessing game built in Python featuring clean game logic, input validation, and replayability.',
    highlights: [
      'Randomized word selection with attempt tracking',
      'Input validation and clear win/loss feedback',
      'Modular Python code structure'
    ],
    tech: ['Python']
  },
  graphics: {
    cat: 'Design & Branding',
    title: 'Graphics & Creative Design',
    desc: 'Custom YouTube thumbnails, social media templates, and responsive WordPress, Elementor & WIX layouts crafted with visual hierarchy.',
    highlights: [
      'High-CTR YouTube thumbnail and social media template design',
      'Custom WordPress, Elementor, WIX, and Blogger layouts',
      'Consistent typography, spacing, and color theory'
    ],
    tech: ['Thumbnail Design', 'Template Design', 'WordPress', 'Elementor', 'WIX']
  }
};

const modal = document.getElementById('projectModal');
const modalClose = document.getElementById('modalClose');

document.querySelectorAll('.visit-project-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    const data = projectData[btn.dataset.project];
    if (!data || !modal) return;
    document.getElementById('modalCat').textContent = data.cat;
    document.getElementById('modalTitle').textContent = data.title;
    document.getElementById('modalDesc').textContent = data.desc;
    document.getElementById('modalHighlights').innerHTML = data.highlights
      .map((item) => `<li>${item}</li>`)
      .join('');
    document.getElementById('modalTech').innerHTML = data.tech
      .map((t) => `<span class="mono-pill">${t}</span>`)
      .join('');
    modal.classList.add('open');
  });
});

if (modalClose && modal) {
  modalClose.addEventListener('click', () => modal.classList.remove('open'));
  modal.addEventListener('click', (e) => {
    if (e.target === modal) modal.classList.remove('open');
  });
}

// Privacy Policy & Terms Modal
const openPrivacy = document.getElementById('openPrivacy');
const openTerms = document.getElementById('openTerms');

function openLegalModal(cat, title, desc, points) {
  if (!modal) return;
  document.getElementById('modalCat').textContent = cat;
  document.getElementById('modalTitle').textContent = title;
  document.getElementById('modalDesc').textContent = desc;
  document.getElementById('modalHighlights').innerHTML = points.map((p) => `<li>${p}</li>`).join('');
  document.getElementById('modalTech').innerHTML = '<span class="mono-pill">Anza Aleem Portfolio</span>';
  modal.classList.add('open');
}

if (openPrivacy) {
  openPrivacy.addEventListener('click', (e) => {
    e.preventDefault();
    openLegalModal(
      'LEGAL',
      'Privacy Policy',
      'Your privacy is respected on Anza Aleem\'s portfolio website.',
      [
        'Contact form details (name, phone, project requirements) are only used to respond to your inquiry via WhatsApp or Email.',
        'No personal data is sold, shared, or stored with third-party advertisers.',
        'External links (GitHub, LinkedIn, Upwork) follow their respective privacy policies.'
      ]
    );
  });
}

if (openTerms) {
  openTerms.addEventListener('click', (e) => {
    e.preventDefault();
    openLegalModal(
      'LEGAL',
      'Terms & Conditions',
      'By browsing or contacting through this portfolio, you agree to the following terms:',
      [
        'All project descriptions, designs, and certifications belong to Anza Aleem.',
        'Project inquiries and freelance collaborations are subject to mutually agreed timelines and scope.',
        'For any questions, contact anzaaleem1122@gmail.com.'
      ]
    );
  });
}

// AI Assistant Chatbot
const chatbotToggle = document.getElementById('chatbotToggle');
const chatbotWindow = document.getElementById('chatbotWindow');
const chatbotClose = document.getElementById('chatbotClose');
const chatbotMessages = document.getElementById('chatbotMessages');
const chatbotForm = document.getElementById('chatbotForm');
const chatbotInput = document.getElementById('chatbotInput');

const botReplies = {
  skills: {
    intro: 'Anza specializes in:',
    points: [
      'Development: Python, Java, HTML5, CSS3, React.js, Next.js, Flutter, Dart, MySQL',
      'Web & Design: WordPress, Elementor, WIX, Thumbnails & Templates',
      'Marketing: Digital Marketing, Social Media, Lead Gen & Email Hunting'
    ]
  },
  projects: {
    intro: 'Her featured projects include:',
    points: [
      'Emotion-Based Music Player (Python / MySQL)',
      'Health-Hub App (HTML / CSS / Java)',
      'HostelVoice (React.js / Next.js / Java)',
      'Python Hangman Game (Python)',
      'Graphics & Creative Design (Thumbnails, Templates, WordPress / WIX)'
    ]
  },
  experience: {
    intro: 'Anza\'s professional experience:',
    points: [
      'Social Media Manager (2026)',
      'Web Developer Intern — Fentix Tech',
      'Teacher (2024 – 2025)',
      'Freelancer (2023 – 2025)'
    ]
  },
  contact: {
    intro: 'You can reach Anza directly via:',
    points: [
      'Email: anzaaleem1122@gmail.com',
      'WhatsApp: +92 329 2450128',
      'GitHub: @Vibesonly0'
    ]
  }
};

function addMessage(data, isUser, showContactActions = false) {
  if (!chatbotMessages) return;
  const div = document.createElement('div');
  div.className = isUser ? 'user-msg' : 'bot-msg';

  if (typeof data === 'string') {
    div.textContent = data;
  } else {
    const p = document.createElement('p');
    p.className = 'bot-intro';
    p.textContent = data.intro;
    div.appendChild(p);

    const ul = document.createElement('ul');
    ul.className = 'bot-list';
    data.points.forEach((pt) => {
      const li = document.createElement('li');
      li.textContent = pt;
      ul.appendChild(li);
    });
    div.appendChild(ul);
  }

  if (showContactActions) {
    const actions = document.createElement('div');
    actions.className = 'bot-actions';
    actions.innerHTML = `
      <a href="mailto:anzaaleem1122@gmail.com" class="bot-action-btn"><i class="fas fa-envelope"></i> Email</a>
      <a href="https://wa.me/923292450128" target="_blank" rel="noopener noreferrer" class="bot-action-btn whatsapp"><i class="fab fa-whatsapp"></i> WhatsApp</a>
    `;
    div.appendChild(actions);
  }

  chatbotMessages.appendChild(div);
  chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
}

function getBotReply(query) {
  const q = query.toLowerCase();
  if (q.includes('skill') || q.includes('tech') || q.includes('tool')) return { data: botReplies.skills, isContact: false };
  if (q.includes('project') || q.includes('work') || q.includes('app')) return { data: botReplies.projects, isContact: false };
  if (q.includes('exp') || q.includes('job') || q.includes('intern')) return { data: botReplies.experience, isContact: false };
  if (q.includes('contact') || q.includes('email') || q.includes('phone') || q.includes('hire') || q.includes('whatsapp')) {
    return { data: botReplies.contact, isContact: true };
  }
  return { data: 'Thanks for asking! You can ask me about Anza\'s skills, projects, experience, or contact details.', isContact: false };
}

if (chatbotToggle && chatbotWindow) {
  chatbotToggle.addEventListener('click', () => chatbotWindow.classList.toggle('open'));
}
if (chatbotClose && chatbotWindow) {
  chatbotClose.addEventListener('click', () => chatbotWindow.classList.remove('open'));
}

document.querySelectorAll('.chatbot-quick button').forEach((btn) => {
  btn.addEventListener('click', () => {
    const key = btn.dataset.q;
    addMessage(btn.textContent, true);
    setTimeout(() => addMessage(botReplies[key] || botReplies.skills, false, key === 'contact'), 250);
  });
});

if (chatbotForm && chatbotInput) {
  chatbotForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const val = chatbotInput.value.trim();
    if (!val) return;
    addMessage(val, true);
    chatbotInput.value = '';
    const reply = getBotReply(val);
    setTimeout(() => addMessage(reply.data, false, reply.isContact), 300);
  });
}

// WhatsApp Contact Form
const whatsappForm = document.getElementById('whatsappContactForm');
if (whatsappForm) {
  whatsappForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('cName').value.trim();
    const phone = document.getElementById('cPhone').value.trim();
    const msg = document.getElementById('cMsg').value.trim();
    const text = `Hello Anza!%0AName: ${encodeURIComponent(name)}%0APhone: ${encodeURIComponent(phone)}%0ARequirements: ${encodeURIComponent(msg)}`;
    window.open(`https://wa.me/923292450128?text=${text}`, '_blank', 'noopener,noreferrer');
  });
}
