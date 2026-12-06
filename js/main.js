// Mobile Menu Toggle
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileDrawer = document.getElementById('mobileDrawer');

mobileMenuBtn.addEventListener('click', () => {
  const isHidden = mobileDrawer.classList.toggle('hidden');
  mobileMenuBtn.setAttribute('aria-expanded', String(!isHidden));
});

document.querySelectorAll('.mobile-nav-link').forEach(link => {
  link.addEventListener('click', () => {
    mobileDrawer.classList.add('hidden');
    mobileMenuBtn.setAttribute('aria-expanded', 'false');
  });
});

// Service Tabs Data & Switching
const servicesData = {
  bespoke: {
    tag: 'Signature Couture & Ready-to-Order',
    timeline: 'Timeline: 2 – 4 Weeks',
    title: 'Bespoke Garment Design & Custom Tailoring',
    desc: 'From architectural power suiting and fluid silk dresses to modern occasion wear, we sketch, drape, and construct one-of-a-kind garments engineered specifically for your exact measurements and color palette.',
    features: [
      '1-on-1 silhouette sketching & fabric swatch curation',
      '24-point anatomical measurement & muslin toile fitting',
      'Hand-finished French seams & custom lining options',
      'Complimentary post-delivery micro-alterations'
    ],
    price: 'From ₦145,000 / $180',
    serviceName: 'Bespoke Garment Design',
    img: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&w=900&q=85'
  },
  wardrobe: {
    tag: 'Capsule Architecture & Closet Curation',
    timeline: 'Timeline: 1 – 2 Weeks',
    title: 'Personal Wardrobe Styling & Capsule Curation',
    desc: 'We audit your existing closet, identify missing foundational silhouettes, custom-make key anchor pieces, and build a cohesive 25-to-40 outfit digital lookbook tailored to your daily life.',
    features: [
      'In-home or virtual closet edit & color undertone analysis',
      '3 custom-tailored anchor garments designed to mix & match',
      'Curated footwear, bag & eyewear sourcing list',
      'Interactive mobile lookbook organized by occasion'
    ],
    price: 'From ₦210,000 / $260',
    serviceName: 'Personal Wardrobe Styling',
    img: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=900&q=85'
  },
  event: {
    tag: 'Galas, Weddings & Press Appearances',
    timeline: 'Timeline: 3 – 6 Weeks',
    title: 'Event, Bridal & Red-Carpet Styling',
    desc: 'End-to-end visual direction for milestone moments—combining custom couture gown or tuxedo construction with jewelry sourcing, hair/makeup moodboards, and on-site dressing support.',
    features: [
      'Custom couture gown or tailored evening ensemble',
      'Private fittings with senior creative director',
      'Jewelry, clutch & bespoke shoe coordination',
      'Optional on-location event dressing & steaming'
    ],
    price: 'From ₦290,000 / $350',
    serviceName: 'Event & Red-Carpet Styling',
    img: 'https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=900&q=85'
  }
};

const serviceTabs = document.querySelectorAll('.service-tab');
const srvBookBtn = document.getElementById('srvBookBtn');

serviceTabs.forEach(tab => {
  tab.addEventListener('click', () => {
    serviceTabs.forEach(t => {
      t.classList.remove('bg-magenta', 'text-white', 'shadow-sm');
      t.classList.add('bg-white', 'text-plum', 'border', 'border-blush');
      t.setAttribute('aria-selected', 'false');
    });
    tab.classList.remove('bg-white', 'text-plum', 'border', 'border-blush');
    tab.classList.add('bg-magenta', 'text-white', 'shadow-sm');
    tab.setAttribute('aria-selected', 'true');

    const data = servicesData[tab.dataset.service];
    document.getElementById('srvTag').textContent = data.tag;
    document.getElementById('srvTimeline').textContent = data.timeline;
    document.getElementById('srvTitle').textContent = data.title;
    document.getElementById('srvDesc').textContent = data.desc;
    document.getElementById('srvPrice').textContent = data.price;
    document.getElementById('srvImg').src = data.img;
    document.getElementById('srvImg').alt = data.title;
    srvBookBtn.dataset.serviceName = data.serviceName;

    const list = document.getElementById('srvFeatures');
    list.innerHTML = data.features.map(item => `
      <li class="flex items-start gap-2.5">
        <span class="text-magenta font-bold">&#10003;</span>
        <span>${item}</span>
      </li>
    `).join('');
  });
});

srvBookBtn.addEventListener('click', () => {
  const select = document.getElementById('serviceSelect');
  select.value = srvBookBtn.dataset.serviceName;
  document.getElementById('book').scrollIntoView({ behavior: 'smooth' });
});

// Lookbook Filtering
const filterBtns = document.querySelectorAll('.filter-btn');
const lookCards = document.querySelectorAll('.look-card');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => {
      b.classList.remove('bg-plum', 'text-petal');
      b.classList.add('bg-white', 'text-plum', 'border', 'border-blush');
    });
    btn.classList.remove('bg-white', 'text-plum', 'border', 'border-blush');
    btn.classList.add('bg-plum', 'text-petal');

    const filter = btn.dataset.filter;
    lookCards.forEach(card => {
      if (filter === 'all' || card.dataset.category === filter) {
        card.classList.remove('hidden');
      } else {
        card.classList.add('hidden');
      }
    });
  });
});

// Lookbook Modal
const lookModal = document.getElementById('lookModal');
const closeModalBtn = document.getElementById('closeModalBtn');
const requestLookBtn = document.getElementById('requestLookBtn');
let activeLookTitle = '';

document.querySelectorAll('.quick-view-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    activeLookTitle = btn.dataset.title;
    document.getElementById('modalTitle').textContent = btn.dataset.title;
    document.getElementById('modalCategory').textContent = btn.dataset.category;
    document.getElementById('modalFabric').textContent = btn.dataset.fabric;
    document.getElementById('modalNotes').textContent = btn.dataset.notes;
    document.getElementById('modalImg').src = btn.dataset.img;
    document.getElementById('modalImg').alt = btn.dataset.title;
    lookModal.classList.remove('hidden');
  });
});

closeModalBtn.addEventListener('click', () => lookModal.classList.add('hidden'));
lookModal.addEventListener('click', (e) => {
  if (e.target === lookModal) lookModal.classList.add('hidden');
});

requestLookBtn.addEventListener('click', () => {
  lookModal.classList.add('hidden');
  document.getElementById('occasionInput').value = `Inspired by: ${activeLookTitle}`;
  document.getElementById('book').scrollIntoView({ behavior: 'smooth' });
});

// Client Stories Slider
const stories = [
  {
    quote: '“MAISON KORA completely transformed how I dress for work and travel. Every blazer and dress fits like a second skin, and my digital lookbook saves me twenty minutes every morning.”',
    author: 'Dr. Toluwalase Adeyemi',
    role: 'Founder & Creative Director • Lagos'
  },
  {
    quote: '“Instead of stressing over separate tailors and stylists for my book tour, Maison Kora designed five interchangeable pieces and styled every appearance down to the earrings.”',
    author: 'Chioma Nwosu-Eze',
    role: 'Author & Cultural Strategist • London & Ibadan'
  },
  {
    quote: '“The attention to proportion and fabric drape is unmatched. I walked into my keynote feeling completely at ease because the garment was literally built around how I move.”',
    author: 'Zainab Bello-Martins',
    role: 'Venture Partner • Abuja'
  }
];
let currentStory = 0;

function renderStory(idx) {
  document.getElementById('quoteText').textContent = stories[idx].quote;
  document.getElementById('quoteAuthor').textContent = stories[idx].author;
  document.getElementById('quoteRole').textContent = stories[idx].role;
}

document.getElementById('prevStory').addEventListener('click', () => {
  currentStory = (currentStory - 1 + stories.length) % stories.length;
  renderStory(currentStory);
});
document.getElementById('nextStory').addEventListener('click', () => {
  currentStory = (currentStory + 1) % stories.length;
  renderStory(currentStory);
});

// Prevent Past Dates in Booking Input
const dateInput = document.getElementById('preferredDate');
const todayStr = new Date().toISOString().split('T')[0];
dateInput.setAttribute('min', todayStr);

// Booking Form Submission
const bookingForm = document.getElementById('bookingForm');
const bookingConfirmation = document.getElementById('bookingConfirmation');
const formError = document.getElementById('formError');

bookingForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('clientName').value.trim();
  const email = document.getElementById('clientEmail').value.trim();
  const service = document.getElementById('serviceSelect').value;
  const location = document.getElementById('locationSelect').value;
  const date = dateInput.value;

  if (!name || !email || !email.includes('@') || !date) {
    formError.textContent = 'Please complete your name, a valid email address, and your preferred consultation date.';
    formError.classList.remove('hidden');
    return;
  }

  formError.classList.add('hidden');
  document.getElementById('confirmationSummary').textContent =
    `Thank you, ${name}. Your ${service} consultation (${location}) for ${date} has been logged. Our concierge has sent a calendar invitation to ${email}.`;
  bookingForm.classList.add('hidden');
  bookingConfirmation.classList.remove('hidden');
});

document.getElementById('resetBookingBtn').addEventListener('click', () => {
  bookingForm.reset();
  bookingConfirmation.classList.add('hidden');
  bookingForm.classList.remove('hidden');
});

// Newsletter Signup
document.getElementById('newsletterForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const email = document.getElementById('newsletterEmail').value.trim();
  if (!email) return;
  const msg = document.getElementById('newsletterMsg');
  msg.textContent = 'Welcome to The Private Style Dispatch.';
  msg.classList.remove('hidden');
  e.target.reset();
});

// Scroll Reveal Observer
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.fade-in-up').forEach(el => observer.observe(el));
