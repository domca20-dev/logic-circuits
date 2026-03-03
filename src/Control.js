class Control {
    /**
     * Creates a UI control element with a label, input, and optional button.
     * @param {HTMLElement} parent - The parent element to append the control to
     * @param {string} labelText - The label text for the control
     * @param {string} type - The input type ("number", "text", "button", etc.)
     * @param {*} defaultValue - The default value for the input
     * @param {function|null} callback - Optional callback for button clicks or input changes
     */
    constructor(parent, labelText, type, defaultValue, callback = null) {
        this.container = document.createElement("div");
        this.container.className = "control-container";

        if (type === "button") {
            this.button = document.createElement("button");
            this.button.className = "control-button";
            this.button.textContent = labelText;
            if (callback) {
                this.button.addEventListener("click", callback);
            }
            this.container.appendChild(this.button);
        } else {
            this.label = document.createElement("label");
            this.label.className = "control-label";
            this.label.textContent = labelText;

            this.input = document.createElement("input");
            this.input.className = "control-input";
            this.input.type = type;
            this.input.value = defaultValue;

            if (type === "number") {
                this.input.step = "any";
            }

            if (callback) {
                this.input.addEventListener("change", callback);
            }

            this.container.appendChild(this.label);
            this.container.appendChild(this.input);
        }

        parent.appendChild(this.container);
    }

    getValue() {
        if (this.input) {
            return this.input.type === "number"
                ? parseFloat(this.input.value)
                : this.input.value;
        }
        return null;
    }

    setValue(value) {
        if (this.input) {
            this.input.value = value;
        }
    }

    setLabel(text) {
        if (this.button) {
            this.button.textContent = text;
        } else if (this.label) {
            this.label.textContent = text;
        }
    }

    setEnabled(enabled) {
        if (this.input) {
            this.input.disabled = !enabled;
        }
    }
}
