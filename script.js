const canvas = document.getElementById("smileyCanvas");
const ctx = canvas.getContext("2d");

// Function to draw the smiley face
function drawSmiley() {

    // Clear previous drawing
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw face
    ctx.beginPath();
    ctx.arc(200, 200, 140, 0, Math.PI * 2);
    ctx.fillStyle = "#FFD966";
    ctx.fill();
    ctx.strokeStyle = "#294D3A";
    ctx.lineWidth = 5;
    ctx.stroke();

    // Draw left eye
    ctx.beginPath();
    ctx.arc(150, 165, 12, 0, Math.PI * 2);
    ctx.fillStyle = "#294D3A";
    ctx.fill();

    // Draw right eye
    ctx.beginPath();
    ctx.arc(250, 165, 12, 0, Math.PI * 2);
    ctx.fill();

    // Draw nose
    ctx.beginPath();
    ctx.arc(200, 205, 8, 0, Math.PI * 2);
    ctx.fillStyle = "#E6A23C";
    ctx.fill();

    // Draw smiling mouth
    ctx.beginPath();
    ctx.arc(200, 195, 80, 0.2, Math.PI - 0.2);
    ctx.strokeStyle = "#294D3A";
    ctx.lineWidth = 6;
    ctx.lineCap = "round";
    ctx.stroke();
}

// Function to clear canvas
function clearCanvas() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
}

// Function to download smiley
function downloadSmiley() {
    const link = document.createElement("a");
    link.download = "my-smiley.png";
    link.href = canvas.toDataURL("image/png");
    link.click();
}

// Draw smiley when page loads
drawSmiley();