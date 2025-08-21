"use strict";

const fileInput = document.getElementById("upload-avatar");
const dropArea = document.getElementById("drop-area");
const errorDiv = document.getElementById("upload-error");

dropArea.addEventListener("click", () => fileInput.click());

["dragenter", "dragover"].forEach((eventName) => {
  dropArea.addEventListener(eventName, (e) => {
    e.preventDefault();
    dropArea.classList.add("dragover");
  });
});

["dragleave", "drop"].forEach((eventName) => {
  dropArea.addEventListener(eventName, (e) => {
    e.preventDefault();
    dropArea.classList.remove("dragover");
  });
});

dropArea.addEventListener("drop", (e) => {
  const file = e.dataTransfer.files[0];
  handleFile(file);
});

fileInput.addEventListener("change", () => {
  const file = fileInput.files[0];
  handleFile(file);
});

let selectedFile = null; // store the file globally

function handleFile(file) {
  errorDiv.textContent = ""; // Clear errors

  const validTypes = ["image/jpeg", "image/png"];
  const maxSize = 500 * 1024;

  if (!file) return;

  if (!validTypes.includes(file.type)) {
    errorDiv.textContent = "Only JPG or PNG files are allowed.";
    return;
  }

  if (file.size > maxSize) {
    errorDiv.textContent = "File is too large. Max size is 500KB.";
    return;
  }

  selectedFile = file; // store the file for form submission

  const reader = new FileReader();
  reader.onload = function (e) {
    dropArea.innerHTML = `<img src="${e.target.result}" style="max-width: 120px; border-radius: 1rem; margin: auto;" />`;
  };
  reader.readAsDataURL(file);
}
