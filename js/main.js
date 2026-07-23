/* ==========================================================================
   1. MOBILE MOBILE DRAWER NAVIGATION MENU
   ========================================================================== */
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');

if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
        navMenu.classList.toggle('open');
        // Smoothly transition the menu icon between bars and close X
        const icon = navToggle.querySelector('i');
        if (navMenu.classList.contains('open')) {
            icon.className = 'fa-solid fa-xmark';
        } else {
            icon.className = 'fa-solid fa-bars';
        }
    });

    // Automatically close the mobile navigation panel when clicking a section link
    document.querySelectorAll('.nav-menu a').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('open');
            navToggle.querySelector('i').className = 'fa-solid fa-bars';
        });
    });
}

/* ==========================================================================
   2. INTERACTIVE MULTI-STEP BOOKING SIMULATION
   ========================================================================== */
function nextStep(stepNumber) {
    // Basic field validation before letting the user move to the next screen segment
    const currentActiveStep = document.querySelector('.form-step.active');
    const inputs = currentActiveStep.querySelectorAll('input, select');
    let allValid = true;

    // Only validate fields if progressing forward
    if (inputs.length > 0) {
        inputs.forEach(input => {
            if (!input.checkValidity()) {
                input.reportValidity();
                allValid = false;
            }
        });
    }

    // If an item is empty/invalid, halt the step progression sequence
    if (!allValid) return;

    // Transition between steps visually
    document.querySelectorAll('.form-step').forEach(step => {
        step.classList.remove('active');
    });

    const targetStep = document.getElementById(`step${stepNumber}`);
    if (targetStep) {
        targetStep.classList.add('active');
    }
}

// Intercept booking submission to show a smooth, high-converting success state
const bookingForm = document.getElementById('bookingForm');
const successMessage = document.getElementById('successMessage');

if (bookingForm && successMessage) {
    bookingForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Hide the active form layout elements cleanly
        document.querySelectorAll('.form-step').forEach(step => {
            step.classList.remove('active');
        });
        
        // Unveil the premium success notification window
        successMessage.classList.remove('hidden');
    });
}

/* ==========================================================================
   3. FAQ ACCORDION INTERACTION MECHANICS
   ========================================================================== */
document.querySelectorAll('.faq-question').forEach(question => {
    question.addEventListener('click', () => {
        const currentItem = question.parentElement;
        const isAlreadyOpen = currentItem.classList.contains('open');

        // Close all other open FAQ slots to keep the interface tidy
        document.querySelectorAll('.faq-item').forEach(item => {
            item.classList.remove('open');
        });

        // Toggle the specific slot the user selected
        if (!isAlreadyOpen) {
            currentItem.classList.add('open');
        }
    });
});