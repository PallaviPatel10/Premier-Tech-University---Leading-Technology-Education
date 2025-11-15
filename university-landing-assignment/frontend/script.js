// Mobile Navigation Toggle
document.addEventListener('DOMContentLoaded', function() {
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');

    if (navToggle) {
        navToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
        });
    }

    // Close mobile menu when clicking on a link
    const navLinks = document.querySelectorAll('.nav-menu a');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            navMenu.classList.remove('active');
        });
    });

    // Smooth scrolling for anchor links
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

    // Form submission handler
    const leadForm = document.getElementById('leadForm');
    if (leadForm) {
        leadForm.addEventListener('submit', handleFormSubmit);
    }

    // Phone number validation (only digits, max 10)
    const phoneInput = document.getElementById('phone');
    if (phoneInput) {
        phoneInput.addEventListener('input', function(e) {
            e.target.value = e.target.value.replace(/[^0-9]/g, '');
            if (e.target.value.length > 10) {
                e.target.value = e.target.value.slice(0, 10);
            }
        });
    }
});

// Scroll to form
function scrollToForm() {
    const formSection = document.getElementById('contact');
    if (formSection) {
        formSection.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}

// Download brochure (simulated)
function downloadBrochure() {
    // In a real scenario, this would download a PDF file
    // For now, we'll show an alert
    alert('Brochure download will be available soon! In a production environment, this would trigger a PDF download.');
    
    // You can also create a downloadable PDF or link to a file
    // window.open('/assets/brochure.pdf', '_blank');
}

// Open fees modal
function openFeesModal() {
    const modal = document.getElementById('feesModal');
    const feesContent = document.getElementById('feesContent');
    
    if (!modal || !feesContent) return;

    // Show loading state
    feesContent.innerHTML = '<p>Loading fees information...</p>';
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';

    // Fetch fees data from API
    const universityId = typeof UNIVERSITY_ID !== 'undefined' ? UNIVERSITY_ID : 'university1';
    fetch(`/api/courses/fees?university=${universityId}`)
        .then(response => response.json())
        .then(data => {
            displayFeesData(data);
        })
        .catch(error => {
            console.error('Error fetching fees:', error);
            feesContent.innerHTML = '<p style="color: red;">Error loading fees information. Please try again later.</p>';
        });
}

// Display fees data in modal
function displayFeesData(data) {
    const feesContent = document.getElementById('feesContent');
    if (!feesContent) return;

    let html = `<h3>${data.name}</h3>`;
    html += '<table class="fees-table">';
    html += '<thead><tr><th>Course</th><th>Duration</th><th>Annual Fees Range</th></tr></thead>';
    html += '<tbody>';

    data.courses.forEach(course => {
        html += '<tr>';
        html += `<td><strong>${course.name}</strong></td>`;
        html += `<td>${course.duration}</td>`;
        html += `<td class="fee-range">₹${course.fees.min.toLocaleString('en-IN')} - ₹${course.fees.max.toLocaleString('en-IN')}</td>`;
        html += '</tr>';
    });

    html += '</tbody></table>';
    html += '<p style="margin-top: 1rem; color: #666;"><em>* Fees are subject to change. Please contact the admission office for the most current information.</em></p>';

    feesContent.innerHTML = html;
}

// Close fees modal
function closeFeesModal() {
    const modal = document.getElementById('feesModal');
    if (modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
}

// Close modal when clicking outside
window.addEventListener('click', function(event) {
    const modal = document.getElementById('feesModal');
    if (event.target === modal) {
        closeFeesModal();
    }
});

// Handle form submission
async function handleFormSubmit(e) {
    e.preventDefault();
    
    const form = e.target;
    const formMessage = document.getElementById('formMessage');
    const submitButton = form.querySelector('button[type="submit"]');
    
    // Get form data
    const formData = {
        fullName: document.getElementById('fullName').value.trim(),
        email: document.getElementById('email').value.trim(),
        phone: document.getElementById('phone').value.trim(),
        state: document.getElementById('state').value,
        course: document.getElementById('course').value,
        intakeYear: document.getElementById('intakeYear').value,
        consent: document.getElementById('consent').checked,
        university: typeof UNIVERSITY_NAME !== 'undefined' ? UNIVERSITY_NAME : 'University',
        timestamp: new Date().toISOString()
    };

    // Validate phone number (10 digits)
    if (formData.phone.length !== 10) {
        showFormMessage(formMessage, 'Please enter a valid 10-digit phone number.', 'error');
        return;
    }

    // Validate consent
    if (!formData.consent) {
        showFormMessage(formMessage, 'Please provide consent to receive communications.', 'error');
        return;
    }

    // Disable submit button and show loading state
    submitButton.disabled = true;
    submitButton.textContent = 'Submitting...';
    formMessage.style.display = 'none';

    // Pipedream endpoint URL
    // IMPORTANT: Replace this with your actual Pipedream workflow endpoint
    const PIPEDREAM_ENDPOINT = 'YOUR_PIPEDREAM_WEBHOOK_URL_HERE';
    
    // If Pipedream endpoint is not set, use a fallback (for testing)
    if (PIPEDREAM_ENDPOINT === 'YOUR_PIPEDREAM_WEBHOOK_URL_HERE') {
        // For development/testing, log the data
        console.log('Form Data:', formData);
        
        // Simulate API call delay
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        // Show success message (in production, this would come from Pipedream)
        showFormMessage(formMessage, 'Thank you! Your information has been submitted successfully. Our team will contact you soon.', 'success');
        form.reset();
        submitButton.disabled = false;
        submitButton.textContent = 'Submit';
        return;
    }

    // Submit to Pipedream
    try {
        const response = await fetch(PIPEDREAM_ENDPOINT, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(formData)
        });

        if (response.ok) {
            showFormMessage(formMessage, 'Thank you! Your information has been submitted successfully. Our team will contact you soon.', 'success');
            form.reset();
        } else {
            throw new Error('Submission failed');
        }
    } catch (error) {
        console.error('Error submitting form:', error);
        showFormMessage(formMessage, 'Sorry, there was an error submitting your form. Please try again later or contact us directly.', 'error');
    } finally {
        submitButton.disabled = false;
        submitButton.textContent = 'Submit';
    }
}

// Show form message
function showFormMessage(element, message, type) {
    if (!element) return;
    
    element.textContent = message;
    element.className = `form-message ${type}`;
    element.style.display = 'block';
    
    // Scroll to message
    element.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    
    // Auto-hide success messages after 5 seconds
    if (type === 'success') {
        setTimeout(() => {
            element.style.display = 'none';
        }, 5000);
    }
}


