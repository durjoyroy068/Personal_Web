var typed = new Typed(".text", {
    strings: ["App Developer", "UI/UX Design", "Web Developer"],
    typeSpeed: 100,
    backSpeed: 100,
    backDelay: 1000,
    loop: true
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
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

// Skills animation
// document.addEventListener('DOMContentLoaded', function() {
//     // Animate progress bars when they come into view
//     const progressBars = document.querySelectorAll('.progress-line span');
//     const circularProgress = document.querySelectorAll('.circular-progress');
    
//     const observer = new IntersectionObserver((entries) => {
//         entries.forEach(entry => {
//             if (entry.isIntersecting) {
//                 if (entry.target.classList.contains('progress-line')) {
//                     // Animate horizontal progress bars
//                     const span = entry.target.querySelector('span');
//                     if (span) {
//                         span.style.width = span.style.width || '0%';
//                         setTimeout(() => {
//                             span.style.width = span.style.width;
//                         }, 100);
//                     }
//                 } else if (entry.target.classList.contains('circular-progress')) {
//                     // Animate circular progress
//                     entry.target.style.opacity = '1';
//                     entry.target.style.transform = 'scale(1)';
//                 }
//             }
//         });
//     }, { threshold: 0.5 });
    
    // Observe progress bars
    // progressBars.forEach(bar => {
    //     observer.observe(bar.parentElement);
    // });
    
    // Observe circular progress
//     circularProgress.forEach(progress => {
//         observer.observe(progress);
//     });
// });