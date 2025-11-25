// Initialize GSAP and ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

// Random position generator for SVG items
function randomPosition(index, total, container) {
    const containerWidth = container.offsetWidth;
    const containerHeight = container.offsetHeight;
    const itemSize = 150;
    
    // Create grid-like zones to prevent too much overlap
    const cols = 3;
    const rows = Math.ceil(total / cols);
    const col = index % cols;
    const row = Math.floor(index / cols);
    
    const zoneWidth = containerWidth / cols;
    const zoneHeight = containerHeight / rows;
    
    // Random position within zone with some padding
    const x = col * zoneWidth + Math.random() * (zoneWidth - itemSize - 40) + 20;
    const y = row * zoneHeight + Math.random() * (zoneHeight - itemSize - 40) + 20;
    
    return { x, y };
}

// Position SVG items randomly
function positionSvgItems() {
    const sections = document.querySelectorAll('.section');
    
    sections.forEach((section) => {
        const svgGrid = section.querySelector('.svg-grid');
        if (!svgGrid) return;
        
        const svgItems = svgGrid.querySelectorAll('.svg-item');
        
        svgItems.forEach((item, index) => {
            const pos = randomPosition(index, svgItems.length, svgGrid);
            item.style.left = pos.x + 'px';
            item.style.top = pos.y + 'px';
        });
    });
}

// Wait for DOM to load
document.addEventListener('DOMContentLoaded', () => {
    
    // Position items randomly
    positionSvgItems();
    
    // Reposition on resize
    let resizeTimeout;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimeout);
        resizeTimeout = setTimeout(() => {
            positionSvgItems();
        }, 250);
    });
    
    // Animate section titles on scroll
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
                    start: 'top 80%',
                    end: 'top 60%',
                    toggleActions: 'play none none reverse'
                }
            }
        );
    });

    // Animate SVG items with stagger
    const sections = document.querySelectorAll('.section');
    
    sections.forEach((section) => {
        const svgItems = section.querySelectorAll('.svg-item');
        
        if (svgItems.length > 0) {
            gsap.fromTo(svgItems,
                {
                    opacity: 0,
                    scale: 0.8
                },
                {
                    opacity: 1,
                    scale: 1,
                    duration: 0.5,
                    stagger: 0.08,
                    ease: 'power2.out',
                    scrollTrigger: {
                        trigger: section,
                        start: 'top 70%',
                        end: 'top 40%',
                        toggleActions: 'play none none reverse'
                    }
                }
            );
        }
    });

    // Animate humor text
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
        document.documentElement.classList.add('smooth-scroll');
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
        setTimeout(() => {
            document.documentElement.classList.remove('smooth-scroll');
        }, 1000);
    });

    // Parallax effect for signature
    gsap.to('.signature-header', {
        y: 50,
        opacity: 0.1,
        scrollTrigger: {
            trigger: 'body',
            start: 'top top',
            end: 'bottom bottom',
            scrub: true
        }
    });

    // Section transitions - fade out previous title when new one appears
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
                        duration: 0.4
                    });
                },
                onLeaveBack: () => {
                    gsap.to(previous.title, {
                        opacity: 1,
                        duration: 0.4
                    });
                }
            });
        }
    });

    console.log('🎨 Portfolio initialized with GSAP animations!');
});