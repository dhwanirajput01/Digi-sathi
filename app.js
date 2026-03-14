/* Simple interactivity for Digi-Sathi */

document.addEventListener('DOMContentLoaded', () => {
    // Add text-to-speech functionality for headers if needed
    // Currently just ensuring basic focus management or interactions
    const buttons = document.querySelectorAll('.btn');
    
    // Add a subtle click sound or visual feedback for seniors
    buttons.forEach(btn => {
        btn.addEventListener('click', function(e) {
            // Let the link normally navigate, this just provides active state feedback
            this.style.transform = 'scale(0.98)';
            setTimeout(() => {
                this.style.transform = '';
            }, 100);
        });
    });
});

// Helper function to read out text (could be added to a "Read Aloud" button later)
function speakText(text) {
    if ('speechSynthesis' in window) {
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.rate = 0.85; // slightly slower for better comprehension
        window.speechSynthesis.speak(utterance);
    }
}
