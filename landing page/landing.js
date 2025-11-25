// Initialize GSAP and ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

// Function to randomly position SVG items
function randomPositionItems(container) {
    const items = container.querySelectorAll('.svg-item');
    const containerWidth = container.offsetWidth;
    const containerHeight = container.offsetHeight;
    const itemSize = 140; // Fixed item size
    
    const positions = [];
    
    items.forEach((item, index) => {
        let attempts = 0;
        let positioned = false;
        
        while (!positioned && attempts < 50) {
            const x = Math.random() * (containerWidth - itemSize);
            const y = Math.random() * (containerHeight - itemSize);
            
            // Check if position overlaps with existing items
            let overlaps = false;
            for (let pos of positions) {
                const distance = Math.sqrt(Math.pow(x - pos.x, 2) + Math.pow(y - pos.y, 2));
                if (distance < itemSize + 20) { // 20px minimum spacing
                    overlaps = true;
                    break;
                }
            }
            
            if (!overlaps) {
                item.style.left = `${x}px`;
                item.style.top = `${y}px`;
                positions.push({ x, y });
                positioned = true;
            }
            
            attempts++;
        }
    });
}

// Wait for DOM to load
document.addEventListener('DOMContentLoaded', () => {
    
    // Position all SVG items randomly
    const svgGrids = document.querySelectorAll('.svg-grid');
    svgGrids.forEach(grid => {
        randomPositionItems(grid);
    });
    
    // Reposition on window resize
    window.addEventListener('resize', () => {
        svgGrids.forEach(grid => {
            randomPositionItems(grid);
        });
    });
    
    // Animate section titles on scroll - faster and smoother
    const sectionTitles = document.querySelectorAll('.section-title');
    
    sectionTitles.forEach((title) => {
        gsap.fromTo(title, 
            {
                opacity: 0,
                y: 30
            },
            {
                opacity: 1,
                y: 0,
                duration: 0.6,
                ease: 'power2.out',
                scrollTrigger: {
                    trigger: title,
                    start: 'top 75%',
                    toggleActions: 'play none none reverse'
                }
            }
        );
    });

    // Animate SVG items with stagger - faster
    const sections = document.querySelectorAll('.section');
    
    sections.forEach((section) => {
        const svgItems = section.querySelectorAll('.svg-item');
        
        if (svgItems.length > 0) {
            gsap.fromTo(svgItems,
                {
                    opacity: 0,
                    scale: 0.7
                },
                {
                    opacity: 1,
                    scale: 1,
                    duration: 0.5,
                    stagger: 0.08,
                    ease: 'back.out(1.4)',
                    scrollTrigger: {
                        trigger: section,
                        start: 'top 65%',
                        toggleActions: 'play none none reverse'
                    }
                }
            );
        }
    });

    // Animate humor text - faster
    const humorText = document.querySelector('.section-humor');
    if (humorText) {
        gsap.fromTo(humorText,
            {
                opacity: 0,
                y: 20
            },
            {
                opacity: 0.7,
                y: 0,
                duration: 0.6,
                ease: 'power2.out',
                scrollTrigger: {
                    trigger: humorText,
                    start: 'top 85%',
                    toggleActions: 'play none none reverse'
                }
            }
        );
    }

    // Add click handlers for SVG items (placeholder navigation)
    const skillsItems = document.querySelectorAll('.skills-section .svg-item');
    skillsItems.forEach(item => {
        item.addEventListener('click', () => {
            console.log('Skills page navigation - to be implemented');
            // Future: window.location.href = 'skills.html';
        });
    });

    const projectItems = document.querySelectorAll('.projects-section .svg-item');
    projectItems.forEach(item => {
        item.addEventListener('click', () => {
            console.log('Projects page navigation - to be implemented');
            // Future: window.location.href = 'projects.html';
        });
    });

    const workItems = document.querySelectorAll('.work-section .svg-item');
    workItems.forEach(item => {
        item.addEventListener('click', () => {
            console.log('Work experience page navigation - to be implemented');
            // Future: window.location.href = 'work.html';
        });
    });

    const contactItems = document.querySelectorAll('.contact-section .svg-item');
    contactItems.forEach(item => {
        item.addEventListener('click', () => {
            const contactType = item.dataset.contact;
            console.log(`Contact: ${contactType} - to be implemented`);
            // Future implementations:
            // if (contactType === 'gmail') window.location.href = 'mailto:your@email.com';
            // if (contactType === 'resume') window.open('resume.pdf');
            // if (contactType === 'download') download resume
        });
    });

    // Smooth scroll for back to top
    document.querySelector('.back-to-top').addEventListener('click', (e) => {
        e.preventDefault();
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // Parallax effect for signature
    gsap.to('.signature-header', {
        y: 100,
        opacity: 0.1,
        scrollTrigger: {
            trigger: 'body',
            start: 'top top',
            end: 'bottom bottom',
            scrub: 1
        }
    });

    // Section transitions - faster fade
    const sectionsWithTitles = [
        { section: '.skills-section', title: '.skills-section .section-title' },
        { section: '.projects-section', title: '.projects-section .section-title' },
        { section: '.work-section', title: '.work-section .section-title' },
        { section: '.contact-section', title: '.contact-section .section-title' }
    ];

    sectionsWithTitles.forEach((current, index) => {
        if (index > 0) {
            const previous = sectionsWithTitles[index - 1];
            
            ScrollTrigger.create({
                trigger: current.section,
                start: 'top 60%',
                onEnter: () => {
                    gsap.to(previous.title, {
                        opacity: 0.2,
                        duration: 0.3
                    });
                },
                onLeaveBack: () => {
                    gsap.to(previous.title, {
                        opacity: 1,
                        duration: 0.3
                    });
                }
            });
        }
    });

    // Add hover effects for SVG items - quicker response
    const allSvgItems = document.querySelectorAll('.svg-item');
    allSvgItems.forEach(item => {
        item.addEventListener('mouseenter', () => {
            gsap.to(item, {
                scale: 1.15,
                duration: 0.25,
                ease: 'power2.out'
            });
        });
        
        item.addEventListener('mouseleave', () => {
            gsap.to(item, {
                scale: 1,
                duration: 0.25,
                ease: 'power2.out'
            });
        });
    });

    console.log('🎨 Portfolio initialized with GSAP animations!');
});