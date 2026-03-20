// JavaScript Interactivity Assignment
// Latex Gloves Website

// Wait for the DOM to fully load before running any code
document.addEventListener('DOMContentLoaded', function() {
    console.log('Website loaded successfully!');
    
    // =============================================
    // LEVEL 1 - Fundamental Interactivity
    // =============================================
    
    // 1. BUTTON INTERACTION
    // Add interactive buttons to each page
    addInteractiveButtons();
    
    // 2. DYNAMIC TEXT UPDATE
    // Update headings/text based on page
    updateDynamicText();
    
    // =============================================
    // LEVEL 2 - Intermediate Interactivity
    // =============================================
    
    // 4. DARK/LIGHT MODE TOGGLE
    setupThemeToggle();
    
    // 5. INTERACTIVE NAVIGATION MENU (Hamburger menu for mobile)
    setupHamburgerMenu();
    
    // 6. FORM HANDLING (on contact page)
    setupFormHandling();
    
    console.log('All JavaScript features initialized successfully!');
});

// =============================================
// 1. BUTTON INTERACTION FUNCTION
// =============================================
function addInteractiveButtons() {
    // Add a button to each page for interactive features
    
    // Check if we're on the home page
    if (document.querySelector('.hero')) {
        const heroSection = document.querySelector('.hero');
        
        // Create a new button
        const infoButton = document.createElement('button');
        infoButton.textContent = 'Show Product Info';
        infoButton.className = 'btn info-btn';
        infoButton.id = 'infoButton';
        infoButton.style.marginLeft = '10px';
        
        // Add the button after the existing Shop Now button
        const shopNowBtn = document.querySelector('.hero .btn');
        if (shopNowBtn) {
            shopNowBtn.parentNode.insertBefore(infoButton, shopNowBtn.nextSibling);
        } else {
            heroSection.appendChild(infoButton);
        }
        
        // Add click event to the button
        infoButton.addEventListener('click', function() {
            console.log('Info button clicked on home page');
            
            // Create or show an information message
            let infoMessage = document.getElementById('infoMessage');
            
            if (!infoMessage) {
                infoMessage = document.createElement('div');
                infoMessage.id = 'infoMessage';
                infoMessage.className = 'info-message';
                infoMessage.style.backgroundColor = '#e3f2fd';
                infoMessage.style.padding = '15px';
                infoMessage.style.marginTop = '20px';
                infoMessage.style.borderRadius = '5px';
                infoMessage.style.border = '1px solid #90caf9';
                heroSection.appendChild(infoMessage);
            }
            
            // Change the message content (visible change)
            infoMessage.innerHTML = '<strong>⭐ Special Offer:</strong> Buy 2 boxes of gloves and get 1 free! Use code: GLOVE20';
            
            // Also change the button text (another visible change)
            this.textContent = 'Offer Displayed!';
            
            // Reset button text after 3 seconds
            setTimeout(() => {
                this.textContent = 'Show Product Info';
            }, 3000);
        });
    }
    
    // Add button to products page
    if (document.querySelector('.products')) {
        const productsSection = document.querySelector('.products');
        
        // Create a button for sorting products
        const sortButton = document.createElement('button');
        sortButton.textContent = 'Sort by Price';
        sortButton.className = 'btn sort-btn';
        sortButton.id = 'sortButton';
        sortButton.style.margin = '20px auto';
        sortButton.style.display = 'block';
        
        productsSection.insertBefore(sortButton, productsSection.firstChild);
        
        // Add click event to sort button
        sortButton.addEventListener('click', function() {
            console.log('Sort button clicked on products page');
            
            const productCards = Array.from(document.querySelectorAll('.product-card'));
            
            // Sort product cards by price
            productCards.sort((a, b) => {
                const priceA = parseFloat(a.querySelector('.price').textContent.replace('$', ''));
                const priceB = parseFloat(b.querySelector('.price').textContent.replace('$', ''));
                return priceA - priceB;
            });
            
            // Reorder the DOM elements (visible change)
            productCards.forEach(card => {
                productsSection.appendChild(card);
            });
            
            // Change button text to show sorting was done
            this.textContent = 'Sorted by Price ✓';
            
            // Reset after 2 seconds
            setTimeout(() => {
                this.textContent = 'Sort by Price';
            }, 2000);
        });
    }
}

// =============================================
// 2. DYNAMIC TEXT UPDATE FUNCTION
// =============================================
function updateDynamicText() {
    // Update text based on time of day (on page load)
    const hours = new Date().getHours();
    let greeting = '';
    
    if (hours < 12) {
        greeting = 'Good Morning!';
    } else if (hours < 18) {
        greeting = 'Good Afternoon!';
    } else {
        greeting = 'Good Evening!';
    }
    
    // Update heading on home page
    const heroHeading = document.querySelector('.hero h2');
    if (heroHeading) {
        const originalText = heroHeading.textContent;
        heroHeading.innerHTML = `${greeting} <br> ${originalText}`;
        console.log('Dynamic text updated with greeting:', greeting);
    }
    
    // Update footer with visit count (using localStorage)
    updateVisitCount();
}

// Helper function for visit count
function updateVisitCount() {
    let visitCount = localStorage.getItem('visitCount');
    
    if (visitCount === null) {
        visitCount = 1;
    } else {
        visitCount = parseInt(visitCount) + 1;
    }
    
    localStorage.setItem('visitCount', visitCount);
    
    const footer = document.querySelector('footer p');
    if (footer) {
        footer.innerHTML += ` | Visit #${visitCount}`;
        console.log(`This is visit number ${visitCount}`);
    }
}

// =============================================
// 4. DARK/LIGHT MODE TOGGLE
// =============================================
function setupThemeToggle() {
    // Create theme toggle button
    const header = document.querySelector('header');
    if (!header) return;
    
    const toggleButton = document.createElement('button');
    toggleButton.id = 'themeToggle';
    toggleButton.textContent = '🌙 Dark Mode';
    toggleButton.style.margin = '10px';
    toggleButton.style.padding = '8px 15px';
    toggleButton.style.borderRadius = '5px';
    toggleButton.style.border = '1px solid #ccc';
    toggleButton.style.cursor = 'pointer';
    toggleButton.style.backgroundColor = '#f0f0f0';
    
    header.appendChild(toggleButton);
    
    // Check for saved theme preference
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-mode');
        toggleButton.textContent = '☀️ Light Mode';
    }
    
    // Add click event for theme toggle
    toggleButton.addEventListener('click', function() {
        console.log('Theme toggle clicked');
        
        // Toggle dark mode class on body
        document.body.classList.toggle('dark-mode');
        
        // Update button text based on current theme
        if (document.body.classList.contains('dark-mode')) {
            this.textContent = '☀️ Light Mode';
            localStorage.setItem('theme', 'dark');
            console.log('Switched to dark mode');
        } else {
            this.textContent = '🌙 Dark Mode';
            localStorage.setItem('theme', 'light');
            console.log('Switched to light mode');
        }
    });
}

// =============================================
// 5. INTERACTIVE NAVIGATION MENU (Hamburger)
// =============================================
function setupHamburgerMenu() {
    // Create hamburger menu for mobile
    const nav = document.querySelector('nav');
    if (!nav) return;
    
    // Create hamburger button
    const hamburgerBtn = document.createElement('div');
    hamburgerBtn.className = 'hamburger-menu';
    hamburgerBtn.innerHTML = '☰';
    hamburgerBtn.style.fontSize = '30px';
    hamburgerBtn.style.cursor = 'pointer';
    hamburgerBtn.style.display = 'none'; // Hidden by default on desktop
    hamburgerBtn.style.padding = '10px';
    
    // Insert hamburger before nav
    nav.parentNode.insertBefore(hamburgerBtn, nav);
    
    // Add CSS for mobile responsiveness
    addMobileStyles();
    
    // Check screen size on load and resize
    function checkScreenSize() {
        if (window.innerWidth <= 768) {
            hamburgerBtn.style.display = 'block';
            nav.style.display = 'none';
        } else {
            hamburgerBtn.style.display = 'none';
            nav.style.display = 'block';
        }
    }
    
    // Initial check
    checkScreenSize();
    
    // Add resize listener
    window.addEventListener('resize', function() {
        checkScreenSize();
        console.log('Window resized to:', window.innerWidth, 'px');
    });
    
    // Toggle menu on hamburger click
    hamburgerBtn.addEventListener('click', function() {
        if (nav.style.display === 'none') {
            nav.style.display = 'block';
            nav.style.position = 'absolute';
            nav.style.backgroundColor = 'white';
            nav.style.width = '100%';
            nav.style.left = '0';
            nav.style.padding = '20px';
            nav.style.boxShadow = '0 2px 5px rgba(0,0,0,0.2)';
            hamburgerBtn.innerHTML = '✕';
            console.log('Menu opened');
        } else {
            nav.style.display = 'none';
            hamburgerBtn.innerHTML = '☰';
            console.log('Menu closed');
        }
    });
}

// Helper function to add mobile styles
function addMobileStyles() {
    const style = document.createElement('style');
    style.textContent = `
        @media screen and (max-width: 768px) {
            nav a {
                display: block;
                padding: 10px;
                text-align: center;
                border-bottom: 1px solid #ddd;
            }
        }
    `;
    document.head.appendChild(style);
}

// =============================================
// 6. FORM HANDLING FUNCTION
// =============================================
function setupFormHandling() {
    // Check if we're on the contact page
    const form = document.querySelector('form');
    if (!form) return;
    
    console.log('Form found on contact page');
    
    // Add form submit event listener
    form.addEventListener('submit', function(event) {
        // Prevent page refresh
        event.preventDefault();
        console.log('Form submission intercepted');
        
        // Get form values
        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const message = document.getElementById('message').value.trim();
        
        console.log('Form values:', { name, email, message });
        
        // Validate inputs
        if (name === '') {
            showFormError('Please enter your name');
            return;
        }
        
        if (email === '') {
            showFormError('Please enter your email');
            return;
        }
        
        // Basic email validation
        if (!email.includes('@') || !email.includes('.')) {
            showFormError('Please enter a valid email address');
            return;
        }
        
        if (message === '') {
            showFormError('Please enter a message');
            return;
        }
        
        if (message.length < 10) {
            showFormError('Message must be at least 10 characters long');
            return;
        }
        
        // If all validation passes
        console.log('Form validation passed');
        
        // Show success message
        showFormSuccess('Thank you for your message! We\'ll get back to you soon.');
        
        // Clear form
        form.reset();
    });
}

// Helper function to show form errors
function showFormError(errorMessage) {
    console.log('Form error:', errorMessage);
    
    // Remove any existing message
    removeExistingFormMessage();
    
    // Create error message element
    const errorDiv = document.createElement('div');
    errorDiv.className = 'form-message error-message';
    errorDiv.textContent = errorMessage;
    errorDiv.style.backgroundColor = '#ffebee';
    errorDiv.style.color = '#c62828';
    errorDiv.style.padding = '10px';
    errorDiv.style.marginTop = '10px';
    errorDiv.style.borderRadius = '5px';
    errorDiv.style.border = '1px solid #ef9a9a';
    
    // Insert after form
    const form = document.querySelector('form');
    form.parentNode.insertBefore(errorDiv, form.nextSibling);
    
    // Remove error after 5 seconds
    setTimeout(() => {
        if (errorDiv.parentNode) {
            errorDiv.remove();
        }
    }, 5000);
}

// Helper function to show form success
function showFormSuccess(successMessage) {
    // Remove any existing message
    removeExistingFormMessage();
    
    // Create success message element
    const successDiv = document.createElement('div');
    successDiv.className = 'form-message success-message';
    successDiv.textContent = successMessage;
    successDiv.style.backgroundColor = '#e8f5e8';
    successDiv.style.color = '#2e7d32';
    successDiv.style.padding = '10px';
    successDiv.style.marginTop = '10px';
    successDiv.style.borderRadius = '5px';
    successDiv.style.border = '1px solid #a5d6a7';
    
    // Insert after form
    const form = document.querySelector('form');
    form.parentNode.insertBefore(successDiv, form.nextSibling);
}

// Helper function to remove existing form messages
function removeExistingFormMessage() {
    const existingMessages = document.querySelectorAll('.form-message');
    existingMessages.forEach(message => message.remove());
}