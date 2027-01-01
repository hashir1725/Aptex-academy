// Mobile navigation
const navToggle = document.querySelector('.nav-toggle');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');

navToggle.addEventListener('click', () => {
    const isOpen = navToggle.getAttribute('aria-expanded') === 'true';
    navToggle.setAttribute('aria-expanded', String(!isOpen));
    navToggle.classList.toggle('open');
    navMenu.classList.toggle('open');
    document.body.classList.toggle('menu-open', !isOpen);
});

navLinks.forEach((link) => {
    link.addEventListener('click', () => {
        navToggle.setAttribute('aria-expanded', 'false');
        navToggle.classList.remove('open');
        navMenu.classList.remove('open');
        document.body.classList.remove('menu-open');
    });
});

// Header style and active section highlighting
const header = document.querySelector('.site-header');
const sections = document.querySelectorAll('main section[id]');

function updateNavigation() {
    header.classList.toggle('scrolled', window.scrollY > 20);

    let current = 'home';
    sections.forEach((section) => {
        if (window.scrollY >= section.offsetTop - 160) current = section.id;
    });

    navLinks.forEach((link) => {
        link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
    });
}

window.addEventListener('scroll', updateNavigation, { passive: true });
updateNavigation();

// Reveal elements as they enter the viewport
const revealElements = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.12 });

revealElements.forEach((element) => revealObserver.observe(element));

// Course details modal
const courseModal = document.getElementById('course-modal');
const modalTitle = document.getElementById('modal-title');
const modalDescription = document.getElementById('modal-description');

const courseDetails = {
    'Web Development': 'Explore website structure, responsive layouts, interactivity and modern web fundamentals through guided, practical learning. Detailed syllabus and course duration can be added here.',
    'Graphic Designing': 'Build a strong foundation in visual composition, typography, colour, branding and design tools. Detailed syllabus, software coverage and course duration can be added here.'
};

function openCourseModal(courseName) {
    modalTitle.textContent = courseName;
    modalDescription.textContent = courseDetails[courseName];
    courseModal.classList.add('open');
    courseModal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
    courseModal.querySelector('.modal-close').focus();
}

function closeCourseModal() {
    courseModal.classList.remove('open');
    courseModal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
}

document.querySelectorAll('.course-button').forEach((button) => {
    button.addEventListener('click', () => openCourseModal(button.dataset.course));
});

document.querySelectorAll('[data-close-modal]').forEach((element) => {
    element.addEventListener('click', closeCourseModal);
});

document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && courseModal.classList.contains('open')) closeCourseModal();
});

// Contact form validation and success state
const contactForm = document.getElementById('contact-form');
const formStatus = document.getElementById('form-status');

function setFieldError(field, message) {
    const error = field.parentElement.querySelector('.field-error');
    field.classList.toggle('invalid', Boolean(message));
    error.textContent = message;
}

contactForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const fields = {
        name: contactForm.elements.name,
        email: contactForm.elements.email,
        phone: contactForm.elements.phone,
        message: contactForm.elements.message
    };

    let isValid = true;
    setFieldError(fields.name, fields.name.value.trim() ? '' : 'Please enter your name.');
    setFieldError(fields.email, /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email.value) ? '' : 'Please enter a valid email address.');
    setFieldError(fields.phone, fields.phone.value.trim() ? '' : 'Please enter your phone number.');
    setFieldError(fields.message, fields.message.value.trim() ? '' : 'Please enter a message.');

    Object.values(fields).forEach((field) => {
        if (field.classList.contains('invalid')) isValid = false;
    });

    if (!isValid) {
        formStatus.textContent = 'Please complete the highlighted fields.';
        formStatus.className = 'form-status error';
        return;
    }

    formStatus.textContent = 'Thank you! Your message is ready to be sent.';
    formStatus.className = 'form-status success';
    contactForm.reset();
});

Object.values(contactForm.elements).forEach((field) => {
    if (field instanceof HTMLInputElement || field instanceof HTMLTextAreaElement) {
        field.addEventListener('input', () => setFieldError(field, ''));
    }
});

// Footer year
document.getElementById('current-year').textContent = new Date().getFullYear();
