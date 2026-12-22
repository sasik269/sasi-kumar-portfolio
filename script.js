/* ==========================================================================
   SASI KUMAR D — PORTFOLIO INTERACTIONS
   ========================================================================== */

(function () {
  'use strict';

  // Keep footer copyright year fresh
  const yearEl = document.getElementById('currentYear');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  /* ------------------------------------------------------------------------
     1. HEADER SCROLL STATE, PROGRESS BAR & BACK TO TOP
     ------------------------------------------------------------------------ */
  const siteHeader = document.getElementById('siteHeader');
  const scrollProgress = document.getElementById('scrollProgress');
  const backToTop = document.getElementById('backToTop');

  function updateScrollUI() {
    const scrollY = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? Math.min(100, Math.max(0, (scrollY / docHeight) * 100)) : 0;

    if (siteHeader) {
      siteHeader.classList.toggle('scrolled', scrollY > 40);
    }
    if (scrollProgress) {
      scrollProgress.style.width = progress + '%';
    }
    if (backToTop) {
      backToTop.classList.toggle('visible', scrollY > 520);
    }
  }

  window.addEventListener('scroll', updateScrollUI, { passive: true });
  updateScrollUI();

  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ------------------------------------------------------------------------
     2. MOBILE NAVIGATION DRAWER
     ------------------------------------------------------------------------ */
  const navToggle = document.getElementById('navToggle');
  const primaryNav = document.getElementById('primaryNav');
  const navLinks = document.querySelectorAll('.nav-link');

  function setMenuOpen(isOpen) {
    if (!navToggle || !primaryNav) return;
    navToggle.setAttribute('aria-expanded', String(isOpen));
    primaryNav.classList.toggle('open', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
  }

  if (navToggle && primaryNav) {
    navToggle.addEventListener('click', () => {
      const expanded = navToggle.getAttribute('aria-expanded') === 'true';
      setMenuOpen(!expanded);
    });

    navLinks.forEach((link) => {
      link.addEventListener('click', () => setMenuOpen(false));
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
      }
    });
  }

  /* ------------------------------------------------------------------------
     3. ACTIVE NAV LINK SCROLL SPY
     ------------------------------------------------------------------------ */
  const sections = document.querySelectorAll('main section[id]');

  const spyObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.getAttribute('id');
        navLinks.forEach((link) => {
          link.classList.toggle('active', link.getAttribute('href') === '#' + id);
        });
      });
    },
    { rootMargin: '-42% 0px -50% 0px', threshold: 0 }
  );

  sections.forEach((section) => spyObserver.observe(section));

  /* ------------------------------------------------------------------------
     4. MINIMAL REVEAL ANIMATIONS
     ------------------------------------------------------------------------ */
  const revealEls = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -36px 0px' }
    );

    revealEls.forEach((el) => revealObserver.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('visible'));
  }

  /* ------------------------------------------------------------------------
     5. SKILLS CATEGORY FILTER
     ------------------------------------------------------------------------ */
  const filterButtons = document.querySelectorAll('.filter-btn');
  const skillCards = document.querySelectorAll('.skill-card');

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.getAttribute('data-filter');

      filterButtons.forEach((b) => {
        const isActive = b === btn;
        b.classList.toggle('active', isActive);
        b.setAttribute('aria-selected', String(isActive));
      });

      skillCards.forEach((card) => {
        const category = card.getAttribute('data-category');
        const show = filter === 'all' || category === filter;
        card.classList.toggle('hidden', !show);
      });
    });
  });

  /* ------------------------------------------------------------------------
     6. INTERACTIVE RAG ARCHITECTURE INSPECTOR
     ------------------------------------------------------------------------ */
  const ragStageDetails = {
    pdf: {
      badge: 'Stage 01 · Ingestion',
      title: 'PDF Documents',
      desc: 'Source documents containing structured and unstructured business knowledge, guides, or operational references uploaded into the knowledge pipeline.'
    },
    loader: {
      badge: 'Stage 02 · Parsing',
      title: 'Document Loader (PyPDFLoader)',
      desc: 'Reads PDF files page by page and extracts raw text along with page metadata so downstream answers remain traceable to the original document.'
    },
    split: {
      badge: 'Stage 03 · Chunking',
      title: 'Text Splitting (RecursiveCharacterTextSplitter)',
      desc: 'Breaks lengthy extracted text into smaller, overlapping semantic chunks that fit embedding and LLM context windows while preserving meaning across boundaries.'
    },
    embed: {
      badge: 'Stage 04 · Vectorization',
      title: 'Embeddings (all-MiniLM-L6-v2)',
      desc: 'Converts each text chunk into a dense numerical vector using Sentence Transformers / Hugging Face embeddings to capture semantic similarity rather than simple keywords.'
    },
    faiss: {
      badge: 'Stage 05 · Storage & Indexing',
      title: 'FAISS Vector Database',
      desc: 'Indexes the generated embedding vectors locally inside FAISS for fast approximate nearest-neighbor similarity search across document chunks.'
    },
    retriever: {
      badge: 'Stage 06 · Semantic Search',
      title: 'Retriever',
      desc: 'Encodes the user question into the same vector space and retrieves the top most relevant chunks from the FAISS index as grounded context.'
    },
    llm: {
      badge: 'Stage 07 · Reasoning',
      title: 'Large Language Model (LLM)',
      desc: 'Receives the user query combined with the retrieved context chunks inside a structured prompt to reason over the document content.'
    },
    response: {
      badge: 'Stage 08 · Output',
      title: 'Contextual Response',
      desc: 'Delivers a concise, context-aware answer grounded directly in the retrieved PDF passages to minimize unsupported responses.'
    }
  };

  const ragNodes = document.querySelectorAll('.rag-node');
  const ragBadge = document.getElementById('ragInspectorBadge');
  const ragTitle = document.getElementById('ragInspectorTitle');
  const ragDesc = document.getElementById('ragInspectorDesc');

  ragNodes.forEach((node) => {
    node.addEventListener('click', () => {
      const key = node.getAttribute('data-stage');
      const info = ragStageDetails[key];
      if (!info) return;

      ragNodes.forEach((n) => n.classList.remove('active'));
      node.classList.add('active');

      if (ragBadge) ragBadge.textContent = info.badge;
      if (ragTitle) ragTitle.textContent = info.title;
      if (ragDesc) ragDesc.textContent = info.desc;
    });
  });

  /* ------------------------------------------------------------------------
     7. COPY TO CLIPBOARD BUTTONS
     ------------------------------------------------------------------------ */
  const copyButtons = document.querySelectorAll('.copy-btn');

  copyButtons.forEach((btn) => {
    btn.addEventListener('click', async () => {
      const value = btn.getAttribute('data-copy');
      if (!value) return;

      const originalLabel = btn.textContent;
      try {
        await navigator.clipboard.writeText(value);
        btn.textContent = 'Copied!';
      } catch {
        // Fallback for older browsers or non-secure file:// contexts
        const temp = document.createElement('textarea');
        temp.value = value;
        temp.style.position = 'fixed';
        temp.style.opacity = '0';
        document.body.appendChild(temp);
        temp.select();
        document.execCommand('copy');
        document.body.removeChild(temp);
        btn.textContent = 'Copied!';
      }

      setTimeout(() => {
        btn.textContent = originalLabel;
      }, 1800);
    });
  });

  /* ------------------------------------------------------------------------
     8. CONTACT FORM (EMAIL & WHATSAPP DISPATCH)
     ------------------------------------------------------------------------ */
  const contactForm = document.getElementById('contactForm');
  const sendWhatsAppBtn = document.getElementById('sendWhatsAppBtn');
  const formStatus = document.getElementById('formStatus');

  function setStatus(message, isError) {
    if (!formStatus) return;
    formStatus.textContent = message;
    formStatus.classList.toggle('error', Boolean(isError));
  }

  function validateFormValues() {
    const name = document.getElementById('senderName')?.value.trim() || '';
    const email = document.getElementById('senderEmail')?.value.trim() || '';
    const subject = document.getElementById('messageSubject')?.value.trim() || '';
    const message = document.getElementById('messageBody')?.value.trim() || '';

    if (!name || !email || !subject || !message) {
      setStatus('Please complete all fields before sending your message.', true);
      return null;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      setStatus('Please enter a valid email address.', true);
      return null;
    }

    return { name, email, subject, message };
  }

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const data = validateFormValues();
      if (!data) return;

      const mailBody = [
        `Hello Sasi Kumar,`,
        '',
        data.message,
        '',
        '---',
        `From: ${data.name}`,
        `Reply-to: ${data.email}`
      ].join('\n');

      const mailtoURL =
        'mailto:sasik2159@gmail.com' +
        '?subject=' + encodeURIComponent(data.subject) +
        '&body=' + encodeURIComponent(mailBody);

      window.location.href = mailtoURL;
      setStatus('Your email client has been opened with your message ready to send.', false);
    });
  }

  if (sendWhatsAppBtn) {
    sendWhatsAppBtn.addEventListener('click', () => {
      const data = validateFormValues();
      if (!data) return;

      const waText = [
        `Hi Sasi Kumar,`,
        `Name: ${data.name}`,
        `Email: ${data.email}`,
        `Subject: ${data.subject}`,
        '',
        data.message
      ].join('\n');

      const waURL = 'https://wa.me/919840874054?text=' + encodeURIComponent(waText);
      window.open(waURL, '_blank', 'noopener,noreferrer');
      setStatus('WhatsApp chat opened in a new tab with your message pre-filled.', false);
    });
  }
})();
