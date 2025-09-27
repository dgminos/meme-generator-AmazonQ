const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');
const imageInput = document.getElementById('imageInput');
const topText = document.getElementById('topText');
const bottomText = document.getElementById('bottomText');
const downloadBtn = document.getElementById('downloadBtn');

let uploadedImage = null;

imageInput.addEventListener('change', function(e) {
    const file = e.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function(event) {
            uploadedImage = new Image();
            uploadedImage.onload = function() {
                generateMeme();
            };
            uploadedImage.src = event.target.result;
        };
        reader.readAsDataURL(file);
    }
});

function generateMeme() {
    if (!uploadedImage) return;

    canvas.width = uploadedImage.width;
    canvas.height = uploadedImage.height;
    
    // Draw image
    ctx.drawImage(uploadedImage, 0, 0);
    
    // Set text style
    ctx.fillStyle = 'white';
    ctx.strokeStyle = 'black';
    ctx.lineWidth = 2;
    ctx.font = `${Math.max(20, canvas.width / 20)}px Arial`;
    ctx.textAlign = 'center';
    
    // Draw top text
    if (topText.value) {
        ctx.fillText(topText.value.toUpperCase(), canvas.width / 2, 50);
        ctx.strokeText(topText.value.toUpperCase(), canvas.width / 2, 50);
    }
    
    // Draw bottom text
    if (bottomText.value) {
        ctx.fillText(bottomText.value.toUpperCase(), canvas.width / 2, canvas.height - 20);
        ctx.strokeText(bottomText.value.toUpperCase(), canvas.width / 2, canvas.height - 20);
    }
    
    canvas.classList.remove('hidden');
    downloadBtn.classList.remove('hidden');
}

function downloadMeme() {
    const link = document.createElement('a');
    link.download = 'meme.png';
    link.href = canvas.toDataURL();
    link.click();
}

// Update meme when text changes
topText.addEventListener('input', generateMeme);
bottomText.addEventListener('input', generateMeme);