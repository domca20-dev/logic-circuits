const controlPanel = document.getElementById("controlPanel");
const viewport = document.getElementById("viewport");

// --- Control panel: input controls ---
const velocityControl = new Control(controlPanel, "Počáteční rychlost (m/s):", "number", 20);
const angleControl = new Control(controlPanel, "Úhel (°):", "number", 45);
const gravityControl = new Control(controlPanel, "Gravitace (m/s²):", "number", -9.81);
const dtControl = new Control(controlPanel, "Časový krok dt (s):", "number", 0.02);

// --- Start / Stop / Reset button ---
let simulationRunning = false;
let animationId = null;
let ball = null;
let trail = [];

const startButton = new Control(controlPanel, "Start", "button", null, () => {
    if (!simulationRunning) {
        startSimulation();
    } else {
        stopAndResetSimulation();
    }
});

// --- Info display ---
const infoDiv = document.createElement("div");
infoDiv.className = "info-display";
infoDiv.innerHTML = "t = 0.00 s<br>x = 0.00 m<br>y = 0.00 m<br>vx = 0.00 m/s<br>vy = 0.00 m/s";
controlPanel.appendChild(infoDiv);

let simulationTime = 0;

function startSimulation() {
    const v0 = velocityControl.getValue();
    const angleDeg = angleControl.getValue();
    const angleRad = angleDeg * Math.PI / 180;
    const vx0 = v0 * Math.cos(angleRad);
    const vy0 = v0 * Math.sin(angleRad);

    // Clear previous trail
    clearTrail();

    // Create or reset ball at origin (bottom-left of viewport)
    if (ball) {
        ball.reset(0, 0, vx0, vy0);
    } else {
        ball = new Ball(viewport, 0, 0, vx0, vy0);
    }

    simulationTime = 0;
    simulationRunning = true;
    startButton.setLabel("Stop / Reset");

    // Disable inputs during simulation
    velocityControl.setEnabled(false);
    angleControl.setEnabled(false);
    gravityControl.setEnabled(false);
    dtControl.setEnabled(false);

    updateInfo();
    simulate();
}

function stopAndResetSimulation() {
    simulationRunning = false;
    if (animationId) {
        cancelAnimationFrame(animationId);
        animationId = null;
    }

    if (ball) {
        ball.reset(0, 0, 0, 0);
    }

    clearTrail();
    simulationTime = 0;
    startButton.setLabel("Start");

    // Re-enable inputs
    velocityControl.setEnabled(true);
    angleControl.setEnabled(true);
    gravityControl.setEnabled(true);
    dtControl.setEnabled(true);

    updateInfo();
}

function simulate() {
    if (!simulationRunning) return;

    const dt = dtControl.getValue();
    const g = gravityControl.getValue();

    // Add trail dot at current position
    addTrailDot(ball.x, ball.y);

    // Euler's method step
    ball.update(dt, g);
    simulationTime += dt;

    updateInfo();

    // Stop if ball hits the ground (y < 0) after it has been launched
    if (ball.y < 0 && simulationTime > dt) {
        ball.y = 0;
        ball.updateElement();
        simulationRunning = false;
        startButton.setLabel("Reset");

        // Re-define button behavior for reset
        startButton.button.onclick = () => {
            stopAndResetSimulation();
            // Restore original behavior
            startButton.button.onclick = () => {
                if (!simulationRunning) {
                    startSimulation();
                } else {
                    stopAndResetSimulation();
                }
            };
        };

        velocityControl.setEnabled(true);
        angleControl.setEnabled(true);
        gravityControl.setEnabled(true);
        dtControl.setEnabled(true);
        return;
    }

    animationId = requestAnimationFrame(simulate);
}

function updateInfo() {
    if (ball) {
        infoDiv.innerHTML =
            `t = ${simulationTime.toFixed(2)} s<br>` +
            `x = ${ball.x.toFixed(2)} m<br>` +
            `y = ${ball.y.toFixed(2)} m<br>` +
            `vx = ${ball.vx.toFixed(2)} m/s<br>` +
            `vy = ${ball.vy.toFixed(2)} m/s`;
    }
}

function addTrailDot(x, y) {
    const dot = document.createElement("div");
    dot.className = "trail-dot";
    const ppm = ball.pixelsPerMeter;
    dot.style.transform = `translate(${x * ppm}px, ${-y * ppm}px)`;
    viewport.appendChild(dot);
    trail.push(dot);
}

function clearTrail() {
    trail.forEach(dot => {
        if (dot.parentNode) {
            dot.parentNode.removeChild(dot);
        }
    });
    trail = [];
}
