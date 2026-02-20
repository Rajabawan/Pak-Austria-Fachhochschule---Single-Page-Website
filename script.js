const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('active');
});

document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navLinks.classList.remove('active');
    });
});

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

document.querySelectorAll('.fade-in').forEach(el => {
    observer.observe(el);
});

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

const contactForm = document.getElementById('contactForm');
const submitBtn = document.getElementById('submitBtn');
const formLoading = document.getElementById('formLoading');
const formSuccess = document.getElementById('formSuccess');

const FORMSPREE_ENDPOINT = 'https://formspree.io/f/mdallwoj';

function validateName(name) {
    return name.trim().length >= 2;
}

function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function validatePhone(phone) {
    if (!phone.trim()) return true;
    const phoneRegex = /^[\d\s\-+()]{10,}$/;
    return phoneRegex.test(phone);
}

function validateProgram(program) {
    return program !== '';
}

function validateMessage(message) {
    return message.trim().length >= 10;
}

function showError(fieldId, message) {
    const errorSpan = document.getElementById(fieldId + 'Error');
    const input = document.getElementById(fieldId);
    if (errorSpan) {
        errorSpan.textContent = message;
    }
    if (input) {
        input.classList.add('error');
        input.classList.remove('valid');
    }
}

function clearError(fieldId) {
    const errorSpan = document.getElementById(fieldId + 'Error');
    const input = document.getElementById(fieldId);
    if (errorSpan) {
        errorSpan.textContent = '';
    }
    if (input) {
        input.classList.remove('error');
        input.classList.add('valid');
    }
}

const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const phoneInput = document.getElementById('phone');
const programInput = document.getElementById('program');
const messageInput = document.getElementById('message');

nameInput.addEventListener('blur', function() {
    if (this.value.trim()) {
        if (validateName(this.value)) {
            clearError('name');
        } else {
            showError('name', 'Please enter at least 2 characters');
        }
    }
});

emailInput.addEventListener('blur', function() {
    if (this.value.trim()) {
        if (validateEmail(this.value)) {
            clearError('email');
        } else {
            showError('email', 'Please enter a valid email address');
        }
    }
});

phoneInput.addEventListener('blur', function() {
    if (this.value.trim()) {
        if (validatePhone(this.value)) {
            clearError('phone');
        } else {
            showError('phone', 'Please enter a valid phone number');
        }
    }
});

programInput.addEventListener('change', function() {
    if (this.value) {
        clearError('program');
    }
});

messageInput.addEventListener('blur', function() {
    if (this.value.trim()) {
        if (validateMessage(this.value)) {
            clearError('message');
        } else {
            showError('message', 'Please enter at least 10 characters');
        }
    }
});

contactForm.addEventListener('submit', async function(e) {
    e.preventDefault();
    
    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const phone = phoneInput.value.trim();
    const program = programInput.value;
    const message = messageInput.value.trim();
    
    let isValid = true;
    
    if (!validateName(name)) {
        showError('name', 'Please enter your full name (at least 2 characters)');
        isValid = false;
    } else {
        clearError('name');
    }
    
    if (!validateEmail(email)) {
        showError('email', 'Please enter a valid email address');
        isValid = false;
    } else {
        clearError('email');
    }
    
    if (!validatePhone(phone)) {
        showError('phone', 'Please enter a valid phone number');
        isValid = false;
    } else {
        clearError('phone');
    }
    
    if (!validateProgram(program)) {
        showError('program', 'Please select a program');
        isValid = false;
    } else {
        clearError('program');
    }
    
    if (!validateMessage(message)) {
        showError('message', 'Please enter your message (at least 10 characters)');
        isValid = false;
    } else {
        clearError('message');
    }
    
    if (!isValid) {
        return;
    }
    
    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending...';
    formLoading.classList.add('show');
    formSuccess.classList.remove('show');
    
    const formData = {
        name: name,
        email: email,
        phone: phone || 'Not provided',
        program: program,
        message: message
    };
    
    try {
        const response = await fetch(FORMSPREE_ENDPOINT, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            },
            body: JSON.stringify(formData)
        });
        
        if (response.ok) {
            formLoading.classList.remove('show');
            formSuccess.classList.add('show');
            
            contactForm.reset();
            
            document.querySelectorAll('.form-group input, .form-group textarea, .form-group select').forEach(el => {
                el.classList.remove('valid');
            });
            
            setTimeout(() => {
                formSuccess.classList.remove('show');
            }, 5000);
        } else {
            throw new Error('Form submission failed');
        }
    } catch (error) {
        formLoading.classList.remove('show');
        alert('Sorry, there was an error sending your message. Please try again or contact us directly at admissions@paf-iast.edu.pk');
    }
    
    submitBtn.disabled = false;
    submitBtn.textContent = 'Send Message';
});
