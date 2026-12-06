function setup() {
    createCanvas(windowWidth, 200);
    background(17);
}

function draw() {
    background(17);

    fill(255, 102, 133);
    noStroke();

    textSize(35);
    textAlign(CENTER, CENTER);

    text("♥", mouseX, mouseY);
}

function windowResized() {
    resizeCanvas(windowWidth, 200);
}