function initPortal() {
    const loader = document.getElementById('loader');
    const video = document.getElementById('v-bg');

    // System Unlocking
    loader.style.opacity = '0';
    loader.style.transform = 'scale(1.1)';

    setTimeout(() => {
        loader.style.display = 'none';
        document.body.classList.remove('is-loading');
    }, 1200);

    // Audio & Video Engagement
    video.muted = false;
    video.volume = 0.5;
    video.play().catch(e => console.log("System Alert: Media blocked by browser policy."));

    console.log("%c ZEUX SYSTEM ONLINE %c", "padding: 5px; background: #000; color: #fff;", "background: transparent;");
}

// Logic: Time & Visitors
document.addEventListener('DOMContentLoaded', () => {
    const timeEl = document.getElementById('local-time');
    const viewEl = document.getElementById('v-count');

    // Live Time Update
    const updateTime = () => {
        const now = new Date();
        timeEl.innerText = now.toLocaleTimeString('tr-TR', { hour12: false });
    };
    setInterval(updateTime, 1000);
    updateTime();

    // Visitor Counter persistence
    let visits = localStorage.getItem('zeux_portal_v1');
    if (!visits) {
        visits = 5890; // Premium start
    }

    let newCount = parseInt(visits) + 1;
    localStorage.setItem('zeux_portal_v1', newCount);

    // Smooth Count animation
    let count = 0;
    const speed = 2000;
    const inc = Math.ceil(newCount / 100);

    const animate = () => {
        count += inc;
        if (count < newCount) {
            viewEl.innerText = count.toLocaleString();
            requestAnimationFrame(animate);
        } else {
            viewEl.innerText = newCount.toLocaleString();
        }
    };
    animate();
});

// Magnetic Grid Interaction
document.addEventListener('mousemove', (e) => {
    const cards = document.querySelectorAll('.glass');
    const x = (window.innerWidth / 2 - e.pageX) / 60;
    const y = (window.innerHeight / 2 - e.pageY) / 60;

    cards.forEach(card => {
        card.style.transform = `perspective(1000px) rotateX(${y}deg) rotateY(${x}deg)`;
    });
});