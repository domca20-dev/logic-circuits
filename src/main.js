const hiButton = document.getElementById("hiButton");
const spawnButton = document.getElementById("spawnButton");
const colorButton = document.getElementById("colorButton");
const scene = document.getElementById("scene");
const world = document.getElementById("world");

const camera = new Camera(scene, world, 0, 0);

let counter = 0;
hiButton.innerHTML = `${counter}`;

// Array to store all spawned objects
const spawnedObjects = [];

// Available colors for color cycling (background gradient, border color)
const colors = [
    { bg: "linear-gradient(180deg, #ffffff 0%, #f5f5f5 100%)", border: "#4a4a4a" },
    { bg: "linear-gradient(180deg, #ffcccc 0%, #ff9999 100%)", border: "#cc0000" },
    { bg: "linear-gradient(180deg, #ccffcc 0%, #99ff99 100%)", border: "#00cc00" },
    { bg: "linear-gradient(180deg, #ccccff 0%, #9999ff 100%)", border: "#0000cc" },
    { bg: "linear-gradient(180deg, #ffffcc 0%, #ffff99 100%)", border: "#cccc00" },
    { bg: "linear-gradient(180deg, #ffccff 0%, #ff99ff 100%)", border: "#cc00cc" },
    { bg: "linear-gradient(180deg, #ccffff 0%, #99ffff 100%)", border: "#00cccc" }
];
let currentColorIndex = 0;

// Drag state
let currentDraggingGate = null;
let dragStartPos = { x: 0, y: 0 };
let gateStartPos = { x: 0, y: 0 };

// Function to create a new logic gate
function createLogicGate(x, y) {
    const gate = document.createElement("div");
    gate.className = "logic-gate";
    gate.style.left = `${x}px`;
    gate.style.top = `${y}px`;

    // Create input connectors container (circles on the left)
    const inputConnectors = document.createElement("div");
    inputConnectors.className = "input-connectors";

    // Create two input circles
    const inputCircle1 = document.createElement("div");
    inputCircle1.className = "connector";

    const inputCircle2 = document.createElement("div");
    inputCircle2.className = "connector";

    inputConnectors.appendChild(inputCircle1);
    inputConnectors.appendChild(inputCircle2);

    // Create the gate body (rectangle)
    const gateBody = document.createElement("div");
    gateBody.className = "gate-body";

    // Add label to the gate
    const gateLabel = document.createElement("span");
    gateLabel.className = "gate-label";
    gateLabel.textContent = "AND";
    gateBody.appendChild(gateLabel);

    // Assemble the component
    gate.appendChild(inputConnectors);
    gate.appendChild(gateBody);

    // Add drag functionality
    gate.addEventListener("mousedown", (e) => {
        if (e.button === 0) {
            currentDraggingGate = gate;
            dragStartPos = { x: e.clientX, y: e.clientY };
            gateStartPos = {
                x: parseFloat(gate.style.left) || 0,
                y: parseFloat(gate.style.top) || 0
            };
            gate.style.cursor = "grabbing";
            e.stopPropagation();
        }
    });

    world.appendChild(gate);
    spawnedObjects.push(gate);

    return gate;
}

// Global mouse move handler for dragging
window.addEventListener("mousemove", (e) => {
    if (!currentDraggingGate) return;

    const deltaX = e.clientX - dragStartPos.x;
    const deltaY = e.clientY - dragStartPos.y;

    currentDraggingGate.style.left = `${gateStartPos.x + deltaX}px`;
    currentDraggingGate.style.top = `${gateStartPos.y + deltaY}px`;
});

// Global mouse up handler
window.addEventListener("mouseup", (e) => {
    if (e.button === 0 && currentDraggingGate) {
        currentDraggingGate.style.cursor = "grab";
        currentDraggingGate = null;
    }
});

// Spawn button click handler
spawnButton.addEventListener("click", () => {
    // Random position within visible area
    const x = 100 + Math.random() * 300;
    const y = 100 + Math.random() * 300;
    createLogicGate(x, y);
    spawnButton.textContent = `Spawn Object (${spawnedObjects.length})`;
});

// Color change button click handler
colorButton.addEventListener("click", () => {
    currentColorIndex = (currentColorIndex + 1) % colors.length;
    const colorScheme = colors[currentColorIndex];

    spawnedObjects.forEach(gate => {
        // Change rectangle background and border
        const gateBody = gate.querySelector(".gate-body");
        if (gateBody) {
            gateBody.style.background = colorScheme.bg;
            gateBody.style.borderColor = colorScheme.border;
        }

        // Change circle borders
        const connectors = gate.querySelectorAll(".connector");
        connectors.forEach(connector => {
            connector.style.borderColor = colorScheme.border;
        });
    });
});

// Hi button counter
hiButton.addEventListener("click", (e) => {
    ++counter;
    hiButton.innerHTML = `${counter}`;
    if (counter === 1) {
        hiButton.style.background = "red";
    } else {
        hiButton.style.background = "green";
    }
});
