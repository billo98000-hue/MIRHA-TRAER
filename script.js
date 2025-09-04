// Page navigation functions (no longer needed - keeping for compatibility)
function showPage1() {
    // No longer needed
}

function showPage2() {
    // No longer needed
}

// Countdown timer functionality
let countdownInterval;
let expiryTimerInterval;

function startCountdown() {
    let timeLeft = 13 * 60 + 50; // 13 minutes and 50 seconds in seconds
    
    countdownInterval = setInterval(() => {
        const minutes = Math.floor(timeLeft / 60);
        const seconds = timeLeft % 60;
        
        const display = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
        document.getElementById('countdown').textContent = display;
        
        timeLeft--;
        
        if (timeLeft < 0) {
            clearInterval(countdownInterval);
            // Reset countdown when it reaches zero
            timeLeft = 13 * 60 + 50;
            startCountdown();
        }
    }, 1000);
}

// 5-minute expiry timer functionality
function startExpiryTimer() {
    let timeLeft = 5 * 60; // 5 minutes in seconds
    
    expiryTimerInterval = setInterval(() => {
        const minutes = Math.floor(timeLeft / 60);
        const seconds = timeLeft % 60;
        
        const display = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
        const timerElement = document.getElementById('expiry-timer');
        if (timerElement) {
            timerElement.textContent = display;
        }
        
        timeLeft--;
        
        if (timeLeft < 0) {
            clearInterval(expiryTimerInterval);
            // Reset timer when it reaches zero
            timeLeft = 5 * 60;
            startExpiryTimer();
        }
    }, 1000);
}

// Add smooth animations and effects
document.addEventListener('DOMContentLoaded', function() {
    // Add click animation to buttons
    const buttons = document.querySelectorAll('.cta-button, .next-btn, .back-btn');
    buttons.forEach(button => {
        button.addEventListener('click', function() {
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 150);
        });
    });

    // Add hover effects to feature items
    const featureItems = document.querySelectorAll('.feature-item');
    featureItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.style.transform = 'translateX(10px)';
            this.style.backgroundColor = 'rgba(255, 215, 0, 0.1)';
        });
        
        item.addEventListener('mouseleave', function() {
            this.style.transform = 'translateX(0)';
            this.style.backgroundColor = 'rgba(255, 255, 255, 0.1)';
        });
    });

    // Add pulse animation to logo
    const logo = document.querySelector('.logo-circle');
    if (logo) {
        setInterval(() => {
            logo.style.boxShadow = '0 0 30px rgba(0, 255, 136, 0.5)';
            setTimeout(() => {
                logo.style.boxShadow = '0 0 20px rgba(0, 255, 136, 0.3)';
            }, 500);
        }, 2000);
    }

    // Add cache control meta tag
    const meta = document.createElement('meta');
    meta.httpEquiv = 'Cache-Control';
    meta.content = 'no-cache, no-store, must-revalidate';
    document.head.appendChild(meta);

    // Start both timers immediately
    startExpiryTimer();
    startCountdown();
});

// Prevent caching
window.addEventListener('beforeunload', function() {
    if (countdownInterval) {
        clearInterval(countdownInterval);
    }
    if (expiryTimerInterval) {
        clearInterval(expiryTimerInterval);
    }
});