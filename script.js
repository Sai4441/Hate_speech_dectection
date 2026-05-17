// ------------------------------
// Smooth Fade-in on Load
// ------------------------------
document.addEventListener("DOMContentLoaded", () => {
    document.body.style.opacity = 0;
    document.body.style.transition = "opacity 1s ease";
    setTimeout(() => {
        document.body.style.opacity = 1;
    }, 100);
});


// ------------------------------
// File Name Preview
// ------------------------------
const fileInput = document.querySelector("input[type='file']");
if (fileInput) {
    fileInput.addEventListener("change", function () {
        const fileName = this.files[0]?.name;
        if (fileName) {
            let label = document.createElement("p");
            label.innerText = "Selected: " + fileName;
            label.style.marginTop = "10px";
            label.style.opacity = "0.8";

            // Remove old label if exists
            const oldLabel = document.querySelector(".file-label");
            if (oldLabel) oldLabel.remove();

            label.classList.add("file-label");
            this.parentNode.appendChild(label);
        }
    });
}


// ------------------------------
// Loading Spinner on Submit
// ------------------------------
const form = document.querySelector("form");

if (form) {
    form.addEventListener("submit", function () {
        const button = form.querySelector("button");

        button.innerHTML = "Analyzing...";
        button.disabled = true;

        // Create spinner
        const spinner = document.createElement("div");
        spinner.classList.add("loader");

        form.appendChild(spinner);
    });
}


// ------------------------------
// Drag & Drop Upload Support
// ------------------------------
if (fileInput) {

    const uploadBox = document.querySelector(".upload-box");

    uploadBox.addEventListener("dragover", (e) => {
        e.preventDefault();
        uploadBox.style.border = "2px dashed #00c6ff";
        uploadBox.style.transform = "scale(1.02)";
    });

    uploadBox.addEventListener("dragleave", () => {
        uploadBox.style.border = "none";
        uploadBox.style.transform = "scale(1)";
    });

    uploadBox.addEventListener("drop", (e) => {
        e.preventDefault();
        uploadBox.style.border = "none";
        uploadBox.style.transform = "scale(1)";

        fileInput.files = e.dataTransfer.files;
    });
}