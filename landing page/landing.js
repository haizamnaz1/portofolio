// Initialize GSAP and ScrollTrigger
gsap.registerPlugin(ScrollTrigger, MotionPathPlugin);

// Wait for DOM to load
document.addEventListener('DOMContentLoaded', () => {
    
    // Split section titles into individual characters for animation
    const sectionTitles = document.querySelectorAll('.section-title');
    
    sectionTitles.forEach((title) => {
        const text = title.textContent;
        title.innerHTML = ''; // Clear the title
        
        // Wrap each character in a span
        text.split('').forEach((char) => {
            const span = document.createElement('span');
            span.className = 'char';
            span.textContent = char === ' ' ? '\u00A0' : char; // Preserve spaces
            title.appendChild(span);
        });
        
        // Animate characters with stagger
        const chars = title.querySelectorAll('.char');
        gsap.to(chars, {
            opacity: 1,
            y: 0,
            duration: 0.8,
            stagger: 0.03,
            ease: 'power3.out',
            scrollTrigger: {
                trigger: title,
                start: 'top 75%',
                toggleActions: 'play none none reverse'
            }
        });
        
        // Also set the title itself to visible
        gsap.set(title, { opacity: 1 });
    });

    // Animated dot that follows scroll with loops and circles
    const originalDot = document.querySelector('.animated-dot');
    const backToTopBtn = document.querySelector('.back-to-top');
    const dotPlaceholder = document.querySelector('.dot-placeholder');
    
    if (originalDot && backToTopBtn) {
        // Create floating dot
        const floatingDot = document.createElement('div');
        floatingDot.className = 'floating-dot';
        floatingDot.textContent = '.';
        document.body.appendChild(floatingDot);
        
        // Create invisible SVG path for motion path animation
        const svgPath = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        svgPath.style.position = 'fixed';
        svgPath.style.width = '100%';
        svgPath.style.height = '100%';
        svgPath.style.top = '0';
        svgPath.style.left = '0';
        svgPath.style.pointerEvents = 'none';
        svgPath.style.zIndex = '0';
        svgPath.style.overflow = 'visible';
        document.body.appendChild(svgPath);
        
        const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        path.setAttribute('fill', 'none');
        path.setAttribute('stroke', 'transparent');
        svgPath.appendChild(path);
        
        // Get initial position of the original dot
        const updateDotPosition = () => {
            const dotRect = originalDot.getBoundingClientRect();
            const btnRect = backToTopBtn.getBoundingClientRect();
            const documentHeight = document.documentElement.scrollHeight;
            const viewportHeight = window.innerHeight;
            const centerX = window.innerWidth / 2;
            
            // Start position - at "Haizam Nazreen**.**" (current viewport position)
            const startX = dotRect.left;
            const startY = dotRect.top;
            
            // End position - back to top button (will be calculated when scrolled to bottom)
            // For now, estimate based on footer position
            const endX = centerX; // Center of button
            const endY = viewportHeight - 100; // Near bottom of viewport
            
            // Create key points for the looping journey
            // These represent positions in viewport coordinates as scroll progresses
            const points = [
                // Start at hero title
                { x: startX, y: startY },
                
                // Journey to first loop (25% scroll) - swoop left
                { x: startX - 50, y: startY + 150 },
                { x: centerX - 200, y: viewportHeight * 0.2 },
                
                // First loop - left swoop
                { x: centerX - 220, y: viewportHeight * 0.25 },
                { x: centerX - 180, y: viewportHeight * 0.3 },
                { x: centerX - 150, y: viewportHeight * 0.28 },
                { x: centerX - 120, y: viewportHeight * 0.32 },
                { x: centerX - 100, y: viewportHeight * 0.3 },
                
                // Transition to circular motion (middle sections)
                { x: centerX - 80, y: viewportHeight * 0.4 },
                { x: centerX - 50, y: viewportHeight * 0.45 },
                
                // Circular/figure-8 motion at 50% scroll
                { x: centerX - 120, y: viewportHeight * 0.48 },
                { x: centerX - 80, y: viewportHeight * 0.5 },
                { x: centerX, y: viewportHeight * 0.45 },
                { x: centerX + 80, y: viewportHeight * 0.5 },
                { x: centerX + 120, y: viewportHeight * 0.52 },
                { x: centerX + 80, y: viewportHeight * 0.55 },
                { x: centerX, y: viewportHeight * 0.58 },
                { x: centerX - 80, y: viewportHeight * 0.55 },
                { x: centerX - 120, y: viewportHeight * 0.6 },
                
                // Transition to second loop
                { x: centerX - 100, y: viewportHeight * 0.65 },
                { x: centerX - 130, y: viewportHeight * 0.7 },
                
                // Second loop at 75% scroll - swoop left again
                { x: centerX - 180, y: viewportHeight * 0.72 },
                { x: centerX - 200, y: viewportHeight * 0.75 },
                { x: centerX - 170, y: viewportHeight * 0.78 },
                { x: centerX - 140, y: viewportHeight * 0.76 },
                { x: centerX - 110, y: viewportHeight * 0.8 },
                { x: centerX - 80, y: viewportHeight * 0.78 },
                
                // Final approach to back to top button
                { x: centerX - 40, y: viewportHeight * 0.82 },
                { x: centerX - 20, y: viewportHeight * 0.85 },
                { x: endX, y: endY }
            ];
            
            // Convert points array to SVG path with smooth curves
            let pathData = `M ${points[0].x} ${points[0].y}`;
            for (let i = 1; i < points.length; i++) {
                const prev = points[i - 1];
                const curr = points[i];
                const next = points[i + 1] || curr;
                
                // Create smooth curves using cubic bezier
                const cp1x = prev.x + (curr.x - prev.x) * 0.5;
                const cp1y = prev.y + (curr.y - prev.y) * 0.5;
                const cp2x = curr.x - (next.x - curr.x) * 0.3;
                const cp2y = curr.y - (next.y - curr.y) * 0.3;
                
                pathData += ` C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${curr.x} ${curr.y}`;
            }
            
            path.setAttribute('d', pathData);
            
            // Set initial position
            gsap.set(floatingDot, {
                x: startX,
                y: startY,
                xPercent: -50,
                yPercent: -50
            });
            
            // Animate dot along the curved path with extra curviness for swoopy motion
            gsap.to(floatingDot, {
                motionPath: {
                    path: path,
                    curviness: 1.5,
                    autoRotate: false
                },
                scrollTrigger: {
                    trigger: 'body',
                    start: 'top top',
                    end: 'bottom bottom',
                    scrub: 1.5,
                    onUpdate: (self) => {
                        // Hide original dot when scrolling starts
                        if (self.progress > 0.05) {
                            originalDot.classList.add('hide');
                            floatingDot.style.opacity = '1';
                        } else {
                            originalDot.classList.remove('hide');
                            floatingDot.style.opacity = '0';
                        }
                        
                        // Show dot placeholder when near the bottom
                        if (self.progress > 0.95) {
                            dotPlaceholder.style.backgroundColor = 'var(--main-color)';
                            floatingDot.style.opacity = '0';
                        } else {
                            dotPlaceholder.style.backgroundColor = 'transparent';
                        }
                    }
                }
            });
        };
        
        // Initial setup
        setTimeout(updateDotPosition, 100);
        window.addEventListener('resize', updateDotPosition);
    }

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

    // Parallax effect for signature - REMOVED (keep it still)
    // No parallax animation for HN signature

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