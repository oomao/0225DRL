function updateClock() {
    const now = new Date();
    
    // Formatting Time
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const seconds = String(now.getSeconds()).padStart(2, '0');
    
    const timeString = `${hours}:${minutes}:${seconds}`;
    
    // Formatting Date
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    const dateString = now.toLocaleDateString(undefined, options);
    
    // Update DOM
    const clockElement = document.getElementById('clock');
    const dateElement = document.getElementById('date');
    
    if (clockElement) clockElement.textContent = timeString;
    if (dateElement) dateElement.textContent = dateString;
}

// Initialize clock
updateClock();

// Update every second
setInterval(updateClock, 1000);

// Add a subtle parallax effect on mouse move for the glass card
document.addEventListener('mousemove', (e) => {
    const card = document.querySelector('.glass-card');
    if (!card) return;
    
    const xAxis = (window.innerWidth / 2 - e.pageX) / 40;
    const yAxis = (window.innerHeight / 2 - e.pageY) / 40;
    
    card.style.transform = `rotateY(${xAxis}deg) rotateX(${yAxis}deg)`;
});

// Reset card position when mouse leaves
document.addEventListener('mouseleave', () => {
    const card = document.querySelector('.glass-card');
    if (!card) return;
    card.style.transform = `rotateY(0deg) rotateX(0deg)`;
});
