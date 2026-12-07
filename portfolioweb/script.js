
    (function () {
      'use strict';

      /* -------------------------------------------------------------------
         1. SVG DATA URI GENERATOR (Zero external image dependencies)
         ------------------------------------------------------------------- */
      function svgToDataUri(svgString) {
        return 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(svgString.trim());
      }

      // Stylized, crisp vector portrait artwork for Hero & Contact cards
      const heroPortraitSvg = svgToDataUri(`
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 680">
          <defs>
            <linearGradient id="bgGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#e9ecef"/>
              <stop offset="100%" stop-color="#cfd5dd"/>
            </linearGradient>
            <linearGradient id="jacketGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#1f2329"/>
              <stop offset="100%" stop-color="#111111"/>
            </linearGradient>
          </defs>
          <rect width="600" height="680" fill="url(#bgGrad)"/>
          <circle cx="470" cy="170" r="140" fill="#c5ff4d" opacity="0.45"/>
          <circle cx="130" cy="490" r="170" fill="#ffffff" opacity="0.5"/>
          <!-- Shoulders / Blazer -->
          <path d="M110 680 C115 530, 195 475, 300 475 C405 475, 485 530, 490 680 Z" fill="url(#jacketGrad)"/>
          <!-- Inner Shirt -->
          <path d="M245 475 L300 585 L355 475 Z" fill="#f4f5f6"/>
          <path d="M275 475 L300 520 L325 475 Z" fill="#c5ff4d"/>
          <!-- Neck -->
          <rect x="266" y="390" width="68" height="98" rx="28" fill="#d99b78"/>
          <!-- Head -->
          <rect x="216" y="210" width="168" height="210" rx="82" fill="#e5a987"/>
          <!-- Hair -->
          <path d="M210 285 C205 185, 255 155, 315 162 C370 168, 395 215, 388 282 C380 235, 350 218, 305 220 C255 222, 224 242, 210 285 Z" fill="#18191c"/>
          <!-- Minimalist Glasses -->
          <rect x="236" y="286" width="52" height="34" rx="10" fill="none" stroke="#111111" stroke-width="5"/>
          <rect x="312" y="286" width="52" height="34" rx="10" fill="none" stroke="#111111" stroke-width="5"/>
          <line x1="288" y1="301" x2="312" y2="301" stroke="#111111" stroke-width="5"/>
          <!-- Eyes & Smile -->
          <circle cx="262" cy="303" r="4.5" fill="#111111"/>
          <circle cx="338" cy="303" r="4.5" fill="#111111"/>
          <path d="M276 356 Q300 374 324 356" fill="none" stroke="#8c4f38" stroke-width="5" stroke-linecap="round"/>
        </svg>
      `);

      const contactPortraitSvg = svgToDataUri(`
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 520">
          <rect width="640" height="520" fill="#16181c"/>
          <circle cx="520" cy="95" r="110" fill="#c5ff4d" opacity="0.2"/>
          <!-- Analytics Dashboard Graphic -->
          <rect x="48" y="54" width="544" height="412" rx="24" fill="#21242b" stroke="#323640" stroke-width="2"/>
          <circle cx="84" cy="88" r="7" fill="#ff5f56"/>
          <circle cx="108" cy="88" r="7" fill="#ffbd2e"/>
          <circle cx="132" cy="88" r="7" fill="#27c93f"/>
          <rect x="84" y="130" width="210" height="22" rx="11" fill="#c5ff4d"/>
          <rect x="84" y="168" width="150" height="14" rx="7" fill="#4b5160"/>
          <!-- Growth Bars -->
          <rect x="84" y="340" width="54" height="86" rx="12" fill="#323640"/>
          <rect x="160" y="300" width="54" height="126" rx="12" fill="#323640"/>
          <rect x="236" y="265" width="54" height="161" rx="12" fill="#464c5a"/>
          <rect x="312" y="220" width="54" height="206" rx="12" fill="#687082"/>
          <rect x="388" y="185" width="54" height="241" rx="12" fill="#c5ff4d"/>
          <rect x="464" y="145" width="54" height="281" rx="12" fill="#c5ff4d"/>
          <!-- Trend Line -->
          <path d="M110 320 L186 280 L262 245 L338 200 L414 165 L490 122" fill="none" stroke="#ffffff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
          <circle cx="490" cy="122" r="9" fill="#c5ff4d" stroke="#111111" stroke-width="3"/>
        </svg>
      `);

      document.getElementById('heroPortraitImg').src = heroPortraitSvg;
      document.getElementById('contactPortraitImg').src = contactPortraitSvg;

      /* -------------------------------------------------------------------
         2. SELECTED WORKS DATA & INTERACTIVE MODAL
         ------------------------------------------------------------------- */
      const projects = [
        {
          id: 'kinetix-growth',
          category: 'Marketing Plan',
          title: 'Full-Funnel SaaS Launch & Pipeline Acceleration',
          client: 'Kinetix Cloud Inc.',
          timeline: '3 Months (Q1 2026)',
          summary: 'Redesigned B2B product positioning, outbound LinkedIn demand engine, and interactive ROI landing pages to scale enterprise demo bookings.',
          outcomes: [
            'Increased qualified enterprise demo requests by +148% in 90 days',
            'Reduced blended Customer Acquisition Cost (CAC) by 42%',
            'Generated $1.4M in net-new attributed sales pipeline'
          ],
          image: svgToDataUri(`
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500">
              <rect width="800" height="500" fill="#141619"/>
              <circle cx="660" cy="110" r="180" fill="#c5ff4d" opacity="0.18"/>
              <rect x="70" y="75" width="660" height="350" rx="26" fill="#1f2228" stroke="#313640" stroke-width="2"/>
              <rect x="115" y="125" width="180" height="24" rx="12" fill="#c5ff4d"/>
              <rect x="115" y="168" width="310" height="16" rx="8" fill="#525866"/>
              <rect x="115" y="235" width="175" height="140" rx="18" fill="#282c34"/>
              <text x="140" y="298" fill="#c5ff4d" font-family="Inter, sans-serif" font-size="38" font-weight="800">+148%</text>
              <text x="140" y="334" fill="#9ca3af" font-family="Inter, sans-serif" font-size="16">Demo Velocity</text>
              <rect x="315" y="235" width="365" height="140" rx="18" fill="#282c34"/>
              <path d="M345 340 Q420 325 470 285 T645 255" fill="none" stroke="#c5ff4d" stroke-width="6" stroke-linecap="round"/>
            </svg>
          `)
        },
        {
          id: 'veloce-social',
          category: 'Social Media',
          title: 'Creator-Led Paid Social & Community Engine',
          client: 'Veloce Mobility',
          timeline: '4 Months (2025)',
          summary: 'Built an authentic short-form video creative system across TikTok and Instagram Reels paired with granular retargeting cohorts.',
          outcomes: [
            'Achieved 4.6x Return on Ad Spend (ROAS) across cold prospecting',
            'Scaled organic community following from 12K to 88K subscribers',
            'Produced 45 modular ad creatives with 38% higher thumb-stop rate'
          ],
          image: svgToDataUri(`
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500">
              <rect width="800" height="500" fill="#e8ecef"/>
              <circle cx="170" cy="120" r="150" fill="#c5ff4d" opacity="0.65"/>
              <rect x="130" y="65" width="230" height="370" rx="32" fill="#111111"/>
              <rect x="150" y="95" width="190" height="230" rx="18" fill="#262930"/>
              <polygon points="230,185 230,235 272,210" fill="#c5ff4d"/>
              <rect x="150" y="345" width="120" height="14" rx="7" fill="#ffffff"/>
              <rect x="150" y="370" width="160" height="12" rx="6" fill="#6b7280"/>
              <rect x="405" y="110" width="275" height="125" rx="24" fill="#ffffff"/>
              <text x="435" y="168" fill="#111111" font-family="Inter, sans-serif" font-size="36" font-weight="800">4.6x ROAS</text>
              <text x="435" y="202" fill="#5c6068" font-family="Inter, sans-serif" font-size="16">Paid Social Scaling</text>
              <rect x="405" y="260" width="275" height="125" rx="24" fill="#111111"/>
              <text x="435" y="318" fill="#c5ff4d" font-family="Inter, sans-serif" font-size="36" font-weight="800">3.2M+</text>
              <text x="435" y="352" fill="#d1d5db" font-family="Inter, sans-serif" font-size="16">Organic Campaign Views</text>
            </svg>
          `)
        },
        {
          id: 'northstar-email',
          category: 'Email Marketing',
          title: 'Automated Lifecycle & Retention Flow Architecture',
          client: 'Northstar Commerce',
          timeline: '6 Weeks (2025)',
          summary: 'Overhauled welcome, post-purchase, and win-back email sequences using behavioral triggers and dynamic product recommendations.',
          outcomes: [
            'Lifted email-attributed revenue from 14% to 34% of total store sales',
            'Boosted repeat 60-day customer purchase rate by 29%',
            'Maintained an average 48.5% open rate across automated flows'
          ],
          image: svgToDataUri(`
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500">
              <rect width="800" height="500" fill="#1c1f24"/>
              <rect x="95" y="80" width="610" height="340" rx="28" fill="#ffffff"/>
              <rect x="135" y="120" width="530" height="72" rx="16" fill="#f4f5f6"/>
              <circle cx="175" cy="156" r="18" fill="#c5ff4d"/>
              <rect x="210" y="144" width="210" height="12" rx="6" fill="#111111"/>
              <rect x="210" y="164" width="140" height="10" rx="5" fill="#6b7280"/>
              <rect x="550" y="140" width="90" height="32" rx="16" fill="#111111"/>
              <text x="568" y="161" fill="#c5ff4d" font-family="Inter, sans-serif" font-size="14" font-weight="700">48.5% OR</text>
              <rect x="135" y="216" width="250" height="164" rx="20" fill="#111111"/>
              <text x="162" y="285" fill="#c5ff4d" font-family="Inter, sans-serif" font-size="40" font-weight="800">34%</text>
              <text x="162" y="322" fill="#ffffff" font-family="Inter, sans-serif" font-size="16">Revenue from Email</text>
              <rect x="415" y="216" width="250" height="164" rx="20" fill="#c5ff4d"/>
              <text x="442" y="285" fill="#111111" font-family="Inter, sans-serif" font-size="40" font-weight="800">+29%</text>
              <text x="442" y="322" fill="#111111" font-family="Inter, sans-serif" font-size="16" font-weight="600">Repeat Order Rate</text>
            </svg>
          `)
        },
        {
          id: 'aetherpay-rebrand',
          category: 'Marketing Plan',
          title: 'Fintech Market Expansion & GTM Playbook',
          client: 'AetherPay Global',
          timeline: '10 Weeks (2025)',
          summary: 'Crafted multi-region go-to-market messaging, partner co-marketing kits, and conversion-focused product pages for European expansion.',
          outcomes: [
            'Onboarded 2,400+ merchant accounts in the first 60 days post-launch',
            'Improved landing page signup conversion from 2.1% to 5.4%',
            'Secured 18 strategic fintech ecosystem channel partnerships'
          ],
          image: svgToDataUri(`
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500">
              <rect width="800" height="500" fill="#dfe4ea"/>
              <circle cx="620" cy="390" r="190" fill="#c5ff4d" opacity="0.55"/>
              <rect x="85" y="80" width="630" height="340" rx="28" fill="#111111"/>
              <circle cx="540" cy="250" r="110" fill="none" stroke="#c5ff4d" stroke-width="3" stroke-dasharray="10 8"/>
              <circle cx="540" cy="250" r="65" fill="#c5ff4d" opacity="0.22"/>
              <circle cx="540" cy="250" r="14" fill="#c5ff4d"/>
              <rect x="130" y="130" width="150" height="28" rx="14" fill="#c5ff4d"/>
              <text x="152" y="149" fill="#111111" font-family="Inter, sans-serif" font-size="14" font-weight="800">EU EXPANSION</text>
              <text x="130" y="230" fill="#ffffff" font-family="Inter, sans-serif" font-size="42" font-weight="800">5.4% CVR</text>
              <text x="130" y="268" fill="#9ca3af" font-family="Inter, sans-serif" font-size="17">2,400+ New Merchants</text>
              <rect x="130" y="315" width="230" height="48" rx="24" fill="#23272f"/>
              <text x="158" y="344" fill="#c5ff4d" font-family="Inter, sans-serif" font-size="15" font-weight="600">18 Channel Partners</text>
            </svg>
          `)
        }
      ];

      const worksGrid = document.getElementById('worksGrid');
      const modal = document.getElementById('projectModal');
      const modalCloseBtn = document.getElementById('modalCloseBtn');
      const modalCtaBtn = document.getElementById('modalCtaBtn');

      projects.forEach((project) => {
        const card = document.createElement('article');
        card.className = 'work-card';
        card.setAttribute('tabindex', '0');
        card.setAttribute('role', 'button');
        card.setAttribute('aria-label', `Open case study: ${project.title}`);

        card.innerHTML = `
          <div class="work-thumb">
            <span class="work-category-pill">${project.category}</span>
            <button type="button" class="work-arrow-btn" aria-label="View details for ${project.title}">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                <line x1="7" y1="17" x2="17" y2="7"></line>
                <polyline points="7 7 17 7 17 17"></polyline>
              </svg>
            </button>
            <img src="${project.image}" alt="${project.title}" />
          </div>
          <div class="work-body">
            <h3 class="work-title">${project.title}</h3>
            <div class="work-meta">
              <span><strong>Client:</strong> ${project.client}</span>
              <span><strong>Timeline:</strong> ${project.timeline}</span>
            </div>
            <p class="work-summary">${project.summary}</p>
          </div>
        `;

        const openModal = () => {
          document.getElementById('modalImg').src = project.image;
          document.getElementById('modalCategory').textContent = project.category;
          document.getElementById('modalTitle').textContent = project.title;
          document.getElementById('modalClient').textContent = project.client;
          document.getElementById('modalTimeline').textContent = project.timeline;
          document.getElementById('modalDesc').textContent = project.summary;

          const outcomesEl = document.getElementById('modalOutcomes');
          outcomesEl.innerHTML = project.outcomes.map((item) => `<li>${item}</li>`).join('');

          modal.classList.add('open');
          document.body.style.overflow = 'hidden';
        };

        card.addEventListener('click', openModal);
        card.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            openModal();
          }
        });

        worksGrid.appendChild(card);
      });

      function closeModal() {
        modal.classList.remove('open');
        document.body.style.overflow = '';
      }

      modalCloseBtn.addEventListener('click', closeModal);
      modalCtaBtn.addEventListener('click', closeModal);
      modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
      });
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('open')) closeModal();
      });

      /* -------------------------------------------------------------------
         3. TESTIMONIALS CAROUSEL
         ------------------------------------------------------------------- */
      function createAvatarSvg(bgColor, hairColor, skinColor) {
        return svgToDataUri(`
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">
            <rect width="120" height="120" fill="${bgColor}"/>
            <circle cx="60" cy="48" r="22" fill="${skinColor}"/>
            <path d="M38 46 C38 24, 82 24, 82 46 C76 34, 44 34, 38 46 Z" fill="${hairColor}"/>
            <path d="M22 120 C24 88, 96 88, 98 120 Z" fill="#111111"/>
          </svg>
        `);
      }

      const testimonials = [
        {
          quote: '"Alex transformed our acquisition pipeline in under 90 days."',
          body: 'Before working together, our paid social spend was plateauing. Alex rebuilt our entire funnel, launched targeted creative testing, and cut our customer acquisition cost by 42% while doubling qualified demos.',
          name: 'Elena Vance',
          role: 'VP of Growth, Kinetix Cloud',
          avatar: createAvatarSvg('#d9f99d', '#1f2937', '#e5a987')
        },
        {
          quote: '"Our email channel went from an afterthought to 34% of revenue."',
          body: 'The automated lifecycle flows Alex architected paid for the entire engagement within three weeks. Every touchpoint feels tailored, strategic, and backed by crystal-clear analytics.',
          name: 'Marcus Sterling',
          role: 'Founder & CEO, Northstar Commerce',
          avatar: createAvatarSvg('#e5e7eb', '#111827', '#c68663')
        },
        {
          quote: '"Sharp strategic thinking paired with relentless execution."',
          body: 'Alex seamlessly aligned our product marketing, paid acquisition, and launch messaging for our European expansion. We hit our Q2 merchant onboarding target six weeks ahead of schedule.',
          name: 'Sophia Lindqvist',
          role: 'Chief Marketing Officer, AetherPay',
          avatar: createAvatarSvg('#fef08a', '#78350f', '#f1c2a3')
        }
      ];

      let currentSlide = 0;
      const contentWrap = document.getElementById('testimonialContent');
      const quoteEl = document.getElementById('testimonialQuote');
      const bodyEl = document.getElementById('testimonialBody');
      const nameEl = document.getElementById('testimonialName');
      const roleEl = document.getElementById('testimonialRole');
      const avatarEl = document.getElementById('testimonialAvatar');
      const dotsWrap = document.getElementById('carouselDots');

      function renderDots() {
        dotsWrap.innerHTML = testimonials
          .map(
            (_, idx) =>
              `<button type="button" class="carousel-dot ${idx === currentSlide ? 'active' : ''}" aria-label="Go to testimonial ${idx + 1}" data-index="${idx}"></button>`
          )
          .join('');

        dotsWrap.querySelectorAll('.carousel-dot').forEach((dot) => {
          dot.addEventListener('click', () => {
            goToSlide(Number(dot.dataset.index));
          });
        });
      }

      function goToSlide(index) {
        currentSlide = (index + testimonials.length) % testimonials.length;
        contentWrap.classList.add('fading');

        setTimeout(() => {
          const item = testimonials[currentSlide];
          quoteEl.textContent = item.quote;
          bodyEl.textContent = item.body;
          nameEl.textContent = item.name;
          roleEl.textContent = item.role;
          avatarEl.src = item.avatar;
          renderDots();
          contentWrap.classList.remove('fading');
        }, 180);
      }

      avatarEl.src = testimonials[0].avatar;
      renderDots();

      document.getElementById('prevTestimonial').addEventListener('click', () => {
        goToSlide(currentSlide - 1);
      });

      document.getElementById('nextTestimonial').addEventListener('click', () => {
        goToSlide(currentSlide + 1);
      });

      /* -------------------------------------------------------------------
         4. FAQ ACCORDION
         ------------------------------------------------------------------- */
      const faqItems = document.querySelectorAll('.faq-item');

      faqItems.forEach((item) => {
        const btn = item.querySelector('.faq-question');
        const answerWrap = item.querySelector('.faq-answer-wrap');

        btn.addEventListener('click', () => {
          const isOpen = item.classList.contains('open');

          // Close all other items for clean single-open focus
          faqItems.forEach((other) => {
            other.classList.remove('open');
            other.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
            other.querySelector('.faq-answer-wrap').style.maxHeight = null;
          });

          if (!isOpen) {
            item.classList.add('open');
            btn.setAttribute('aria-expanded', 'true');
            answerWrap.style.maxHeight = answerWrap.scrollHeight + 'px';
          }
        });
      });

      /* -------------------------------------------------------------------
         5. NAVBAR SCROLL SHADOW & MOBILE DRAWER
         ------------------------------------------------------------------- */
      const navbar = document.getElementById('navbar');
      const mobileMenuBtn = document.getElementById('mobileMenuBtn');
      const mobileDrawer = document.getElementById('mobileDrawer');
      const navLinks = document.querySelectorAll('.nav-links .nav-link');

      window.addEventListener('scroll', () => {
        if (window.scrollY > 16) {
          navbar.classList.add('scrolled');
        } else {
          navbar.classList.remove('scrolled');
        }
      });

      mobileMenuBtn.addEventListener('click', () => {
        const isOpen = mobileDrawer.classList.toggle('open');
        mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
      });

      mobileDrawer.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => {
          mobileDrawer.classList.remove('open');
          mobileMenuBtn.setAttribute('aria-expanded', 'false');
        });
      });

      // Highlight active section link on scroll
      const sections = ['home', 'skills', 'works', 'testimonials', 'faq'];
      window.addEventListener('scroll', () => {
        const scrollPos = window.scrollY + 140;
        sections.forEach((id) => {
          const sec = document.getElementById(id);
          if (!sec) return;
          if (scrollPos >= sec.offsetTop && scrollPos < sec.offsetTop + sec.offsetHeight) {
            navLinks.forEach((lnk) => {
              lnk.classList.toggle('active', lnk.getAttribute('href') === `#${id}`);
            });
          }
        });
      });

      /* -------------------------------------------------------------------
         6. CONTACT FORM VALIDATION & CONFIRMATION
         ------------------------------------------------------------------- */
      const contactForm = document.getElementById('contactForm');
      const formStatus = document.getElementById('formStatus');

      contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const nameInput = document.getElementById('name');
        const emailInput = document.getElementById('email');
        const subjectInput = document.getElementById('subject');
        const messagesInput = document.getElementById('messages');

        let isValid = true;

        function setError(input, errorId, message) {
          const errEl = document.getElementById(errorId);
          if (message) {
            input.classList.add('invalid');
            errEl.textContent = message;
            isValid = false;
          } else {
            input.classList.remove('invalid');
            errEl.textContent = '';
          }
        }

        // Validate Name
        if (!nameInput.value.trim()) {
          setError(nameInput, 'error-name', 'Please enter your name.');
        } else {
          setError(nameInput, 'error-name', '');
        }

        // Validate Email
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailInput.value.trim()) {
          setError(emailInput, 'error-email', 'Please enter your email address.');
        } else if (!emailPattern.test(emailInput.value.trim())) {
          setError(emailInput, 'error-email', 'Please enter a valid email address.');
        } else {
          setError(emailInput, 'error-email', '');
        }

        // Validate Subject
        if (!subjectInput.value.trim()) {
          setError(subjectInput, 'error-subject', 'Please include a subject.');
        } else {
          setError(subjectInput, 'error-subject', '');
        }

        // Validate Message
        if (messagesInput.value.trim().length < 10) {
          setError(messagesInput, 'error-messages', 'Please write a message (at least 10 characters).');
        } else {
          setError(messagesInput, 'error-messages', '');
        }

        if (!isValid) {
          formStatus.style.display = 'none';
          return;
        }

        // Show confirmation feedback
        formStatus.className = 'form-status success';
        formStatus.innerHTML = `
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
            <polyline points="22 4 12 14.01 9 11.01"></polyline>
          </svg>
          <span>Thank you, ${nameInput.value.trim()}! Your message has been sent. I'll reply within 24 hours.</span>
        `;
        contactForm.reset();
      });
    })();
  