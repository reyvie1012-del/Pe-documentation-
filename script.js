// Tab switching functionality
function switchTab(tabName) {
    // Hide all tab contents
    const tabContents = document.querySelectorAll('.tab-content');
    tabContents.forEach(content => {
        content.classList.remove('active');
    });

    // Remove active class from all buttons
    const tabBtns = document.querySelectorAll('.tab-btn');
    tabBtns.forEach(btn => {
        btn.classList.remove('active');
    });

    // Show selected tab content
    document.getElementById(tabName).classList.add('active');

    // Add active class to clicked button
    event.target.classList.add('active');

    // Create emoji explosion effect
    createEmojiExplosion();
}

// Scroll to top functionality
function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// Show/hide scroll indicator based on scroll position
window.addEventListener('scroll', function() {
    const scrollIndicator = document.querySelector('.scroll-indicator');
    if (window.pageYOffset > 300) {
        scrollIndicator.style.display = 'flex';
    } else {
        scrollIndicator.style.display = 'none';
    }
});

// Create floating emojis
function createFloatingEmoji() {
    const emojis = ['💪', '🏃', '⭐', '✨', '🎯', '🔥'];
    const emoji = document.createElement('div');
    emoji.className = 'floating-emoji';
    emoji.textContent = emojis[Math.floor(Math.random() * emojis.length)];
    emoji.style.left = Math.random() * window.innerWidth + 'px';
    emoji.style.top = Math.random() * window.innerHeight + 'px';
    emoji.style.animationDuration = (2 + Math.random() * 2) + 's';
    document.body.appendChild(emoji);

    setTimeout(() => {
        emoji.remove();
    }, 3000);
}

// Create emoji explosion effect
function createEmojiExplosion() {
    for (let i = 0; i < 5; i++) {
        setTimeout(() => {
            createFloatingEmoji();
        }, i * 100);
    }
}

// Add hover effects to cards
document.querySelectorAll('.level-card').forEach((card, index) => {
    card.addEventListener('mouseenter', function() {
        this.style.borderLeftColor = index % 2 === 0 ? '#f093fb' : '#667eea';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.borderLeftColor = '#667eea';
    });
});

// Periodic floating emojis
setInterval(createFloatingEmoji, 3000);

// Initial emoji burst on page load
window.addEventListener('load', function() {
    setTimeout(createEmojiExplosion, 500);
});

// Add keyboard navigation
document.addEventListener('keydown', function(e) {
    const tabs = ['overview', 'deadbug', 'birddog', 'checklist'];
    const currentTab = document.querySelector('.tab-content.active').id;
    const currentIndex = tabs.indexOf(currentTab);

    if (e.key === 'ArrowRight' && currentIndex < tabs.length - 1) {
        const nextBtn = document.querySelectorAll('.tab-btn')[currentIndex + 1];
        nextBtn.click();
    } else if (e.key === 'ArrowLeft' && currentIndex > 0) {
        const prevBtn = document.querySelectorAll('.tab-btn')[currentIndex - 1];
        prevBtn.click();
    }
});

// Add progress animation on scroll
const observerOptions = {
    threshold: 0.5,
    rootMargin: '0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

document.querySelectorAll('.level-card').forEach(card => {
    observer.observe(card);
});

// Add click sound effect (visual feedback)
document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        this.style.transform = 'scale(0.95)';
        setTimeout(() => {
            this.style.transform = 'scale(1.05)';
        }, 100);
    });
});

// Add parallax effect to header
window.addEventListener('scroll', function() {
    const header = document.querySelector('.header');
    const scrolled = window.pageYOffset;
    header.style.transform = 'translateY(' + (scrolled * 0.3) + 'px)';
});

console.log('🎉 Core Stability Exercise Documentation loaded successfully!');
console.log('💡 Tip: Use arrow keys to navigate between tabs!');
