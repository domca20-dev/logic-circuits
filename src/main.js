const hiButton = document.getElementById("hiButton");
const scene = document.getElementById("scene");
const world = document.getElementById("world");

const camera = new Camera(scene, world, 0, 0);

let counter = 0;

hiButton.innerHTML = `${counter}`;

// Create the logic gate component (testDiv)
const testDiv = document.createElement("div");
testDiv.className = "logic-gate";
testDiv.style.left = "200px";
testDiv.style.top = "200px";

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
testDiv.appendChild(inputConnectors);
testDiv.appendChild(gateBody);

world.appendChild(testDiv);

// Drag functionality for the logic gate
let isDraggingGate = false;
let dragStartPos = { x: 0, y: 0 };
let gateStartPos = { x: 0, y: 0 };

testDiv.addEventListener("mousedown", (e) => {
    if (e.button === 0) { // Left click for dragging gate
        isDraggingGate = true;
        dragStartPos = { x: e.clientX, y: e.clientY };
        gateStartPos = {
            x: parseFloat(testDiv.style.left) || 0,
            y: parseFloat(testDiv.style.top) || 0
        };
        testDiv.style.cursor = "grabbing";
        e.stopPropagation(); // Prevent camera from moving
    }
});

window.addEventListener("mousemove", (e) => {
    if (!isDraggingGate) return;

    const deltaX = e.clientX - dragStartPos.x;
    const deltaY = e.clientY - dragStartPos.y;

    testDiv.style.left = `${gateStartPos.x + deltaX}px`;
    testDiv.style.top = `${gateStartPos.y + deltaY}px`;
});

window.addEventListener("mouseup", (e) => {
    if (e.button === 0 && isDraggingGate) {
        isDraggingGate = false;
        testDiv.style.cursor = "grab";
    }
});

hiButton.addEventListener("click", (e) => {
    ++counter;
    hiButton.innerHTML = `${counter}`;
    if(counter === "1"){
        hiButton.style.background = "red";
    } else {
        hiButton.style.background = "green";
    }

});