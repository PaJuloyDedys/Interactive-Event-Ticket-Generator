"use strict";

const header__jorney = document.querySelector(".header-jorney");
const header__secure = document.querySelector(".header-secure");

const ticket = document.querySelector(".ticket-overlay");
const img_ticket = document.querySelector(".ticket-img");
const img_github = document.querySelector(".img-github");
const img_logo = document.querySelector(".img-ticket");
// ticket.style.display = "none";
// img_ticket.style.display = "none";

const date = new Date();
const months = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

const getPosition = function () {
  return new Promise(function (resolve, reject) {
    navigator.geolocation.getCurrentPosition(resolve, reject);
  });
};

const whereAmI = async function (country) {
  try {
    const pos = await getPosition();
    const { latitude: lat, longitude: lng } = pos.coords;
    const resGeo = await fetch(
      `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lng}`
    );
    if (!resGeo.ok) throw new Error("Problem getting location data");
    const dataGeo = await resGeo.json();
    return dataGeo;
  } catch (err) {
    console.error(err);

    // Reject promise returned from async function
    throw err;
  }
};

const position = async function () {
  return await whereAmI().then((data) => `${data.city}, ${data.countryCode}`);
};

const today = `${
  months[date.getMonth()]
} ${date.getDate()}, ${date.getFullYear()}`;

document
  .getElementById("myForm")
  .addEventListener("submit", async function (event) {
    event.preventDefault();

    const username = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const github = document.getElementById("github").value.trim();

    const usernameErrorDiv = document.getElementById("name-error");
    const emailErrorDiv = document.getElementById("email-error");
    const githubErrorDiv = document.getElementById("github-error");

    let hasError = false;
    usernameErrorDiv.textContent = "";
    emailErrorDiv.textContent = "";
    githubErrorDiv.textContent = "";

    if (username === "") {
      usernameErrorDiv.textContent = "Username is required.";
      hasError = true;
    }
    if (email === "") {
      emailErrorDiv.textContent = "Email is required.";
      hasError = true;
    } else if (!/^\S+@\S+\.\S+$/.test(email)) {
      emailErrorDiv.textContent = "Invalid email format.";
      hasError = true;
    }
    if (github === "") {
      githubErrorDiv.textContent = "Github is required.";
      hasError = true;
    }

    if (!hasError) {
      ticket.classList.remove("hidden");
      img_ticket.classList.remove("hidden");
      const currPos = await position();
      document.querySelector(
        ".event-date"
      ).textContent = `${today}, ${currPos}`;

      header__jorney.innerHTML = `Congrats <span class="gradient-text">${username}</span>! Your ticket is ready.`;
      header__secure.innerHTML = `We've emailed your ticket to <span class="red-text">${email}</span> and will send updates in the run up to the event.`;

      document.querySelector(".attendee-name").innerHTML = `${username}`;
      document.querySelector(".attendee-handle").innerHTML = `@${github}`;

      myForm.style.display = "none";
      ticket.classList.remove("hidden");
      img_ticket.classList.remove("hidden");
      document.querySelector(".pattern-lines").classList.add("hidden");

      window.scrollTo({ top: 0, behavior: "smooth" });

      if (selectedFile) {
        // img_ticket.src = "";
        const reader = new FileReader();
        reader.onload = function (e) {
          img_logo.src = e.target.result;
        };
        reader.readAsDataURL(selectedFile);
      }
    }
  });
