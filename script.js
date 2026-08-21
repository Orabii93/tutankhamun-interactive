const maskWrapper = document.getElementById('maskWrapper');
const leftEye = document.querySelector('.left-eye');
const rightEye = document.querySelector('.right-eye');
const speechBubble = document.getElementById('speechBubble');
const speechText = document.getElementById('speechText');
const maskImage = document.getElementById('mask');

let isClicked = false;
const targetText = 'عاوز ايه مننا يعني';

maskWrapper.addEventListener('click', () => {
    if (!isClicked) {
        isClicked = true;
        
        // Open left eye
        leftEye.classList.add('open');
        // Open right eye with slight delay for natural effect
        setTimeout(() => {
            rightEye.classList.add('open');
        }, 100);
        
        // Show speech bubble after eyes open
        setTimeout(() => {
            speechText.textContent = '';
            speechBubble.classList.add('show');
            typeText(targetText);
        }, 900);
        
        // Reset for next click
        setTimeout(() => {
            isClicked = false;
        }, 3000);
    }
});

// Typewriter effect
function typeText(text) {
    let index = 0;
    function type() {
        if (index < text.length) {
            speechText.textContent += text.charAt(index);
            index++;
            setTimeout(type, 80);
        }
    }
    type();
}