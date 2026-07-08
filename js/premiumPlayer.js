// ============================================
// Premium Hymns Player - Opens mp3.html page
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    // Create toggle button that opens mp3.html
    const toggleBtn = document.createElement('button');
    toggleBtn.id = 'playerToggleBtn';
    toggleBtn.className = 'player-toggle-btn';
    toggleBtn.title = 'Open Premium Hymns Player';
    toggleBtn.innerHTML = '<span class="player-toggle-icon">🎵</span><span class="player-toggle-text">Hymns Player</span>';
    toggleBtn.onclick = () => window.open('mp3.html', '_blank');
    document.body.appendChild(toggleBtn);
});

if (typeof module !== 'undefined' && module.exports) { module.exports = {}; }