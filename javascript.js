// This function runs once the entire HTML document is loaded and ready
document.addEventListener('DOMContentLoaded', () => {

    /* ====================================================== */
    /* ==  FUNCTION 1: Fade-in Animation on Scroll         == */
    /* ====================================================== */
    
    // Select all the sections we want to animate
    const sections = document.querySelectorAll('.content-section');

    // Configuration for the IntersectionObserver
    const options = {
        root: null, // 'null' means it observes intersections with the viewport
        rootMargin: '0px',
        threshold: 0.1 // Run the callback when 10% of the section is visible
    };

    // Create the observer
    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            // 'isIntersecting' is true if the element is in the viewport
            if (entry.isIntersecting) {
                // Add the '.visible' class (defined in style.css) to trigger the animation
                entry.target.classList.add('visible');
                
                // Stop observing this element once it's visible so the animation doesn't re-run
                observer.unobserve(entry.target);
            }
        });
    }, options);

    // Tell the observer to watch each of our sections
    sections.forEach(section => {
        observer.observe(section);
    });

    
    /* ====================================================== */
    /* ==  FUNCTION 2: Q&A Accordion Functionality         == */
    /* ====================================================== */
    
    // Get all the individual Q&A items
    const qaItems = document.querySelectorAll('.qa-item');

    qaItems.forEach(item => {
        // Find the clickable question part and the icon inside it
        const question = item.querySelector('.qa-question');
        const icon = question.querySelector('i');

        // Add a click listener to the question
        question.addEventListener('click', () => {
            
            // --- This part closes all *other* items ---
            qaItems.forEach(otherItem => {
                // If it's not the one we clicked AND it's currently active...
                if (otherItem !== item && otherItem.classList.contains('active')) {
                    // ...remove 'active' to close it
                    otherItem.classList.remove('active');
                    // ...and reset its icon to '+'
                    otherItem.querySelector('i').classList.remove('fa-minus');
                    otherItem.querySelector('i').classList.add('fa-plus');
                }
            });

            // --- This part toggles the clicked item ---
            // 'toggle' adds the class if it's not there, and removes it if it is
            item.classList.toggle('active');

            // Change the icon based on whether it's now active
            if (item.classList.contains('active')) {
                icon.classList.remove('fa-plus');
                icon.classList.add('fa-minus'); // Change to '-' (or 'x' in our case)
            } else {
                icon.classList.remove('fa-minus');
                icon.classList.add('fa-plus'); // Change back to '+'
            }
        });
    });
    
    
    /* ====================================================== */
    /* ==  FUNCTION 3: Simple Contact Form Simulation      == */
    /* ====================================================== */
    
    const contactForm = document.getElementById('contact-form');
    
    // Check if the form actually exists on the page
    if(contactForm) {
        contactForm.addEventListener('submit', (e) => {
            // Prevent the form from actually submitting and reloading the page
            e.preventDefault(); 
            
            // In a real project, you would send this data to a server
            // For this demo, we just show a success message
            alert('Thank you! Your message has been sent (simulation).');
            
            // Clear the form fields
            contactForm.reset();
        });
    }

});