class Ball {
    /**
     * Represents a ball with physical properties for projectile motion simulation.
     * @param {HTMLElement} parent - The parent element (viewport) to place the ball in
     * @param {number} x - Initial x position (meters)
     * @param {number} y - Initial y position (meters)
     * @param {number} vx - Initial x velocity (m/s)
     * @param {number} vy - Initial y velocity (m/s)
     */
    constructor(parent, x, y, vx, vy) {
        this.x = x;
        this.y = y;
        this.vx = vx;
        this.vy = vy;

        this.initialX = x;
        this.initialY = y;
        this.initialVx = vx;
        this.initialVy = vy;

        this.element = document.createElement("div");
        this.element.className = "ball";
        parent.appendChild(this.element);

        this.pixelsPerMeter = 50;

        this.updateElement();
    }

    /**
     * Update the ball's position using Euler's method.
     * x(t+dt) = x(t) + vx(t) * dt
     * y(t+dt) = y(t) + vy(t) * dt
     * vx(t+dt) = vx(t)
     * vy(t+dt) = vy(t) + g * dt
     * @param {number} dt - Time step in seconds
     * @param {number} g - Gravitational acceleration (m/s^2), positive downward
     */
    update(dt, g) {
        this.x = this.x + this.vx * dt;
        this.y = this.y + this.vy * dt;
        this.vx = this.vx;
        this.vy = this.vy + g * dt;

        this.updateElement();
    }

    /**
     * Sync the DOM element position with the physics state.
     * Uses CSS transform relative to the ball's base position (set in CSS).
     * Physics: x goes right, y goes up. Screen: translate x right, y negative (up).
     */
    updateElement() {
        const screenX = this.x * this.pixelsPerMeter;
        const screenY = -this.y * this.pixelsPerMeter;
        this.element.style.transform = `translate(${screenX}px, ${screenY}px)`;
    }

    /**
     * Reset the ball to its initial state.
     */
    reset(x, y, vx, vy) {
        this.x = x;
        this.y = y;
        this.vx = vx;
        this.vy = vy;
        this.updateElement();
    }

    /**
     * Remove the ball's DOM element.
     */
    destroy() {
        if (this.element.parentNode) {
            this.element.parentNode.removeChild(this.element);
        }
    }
}
