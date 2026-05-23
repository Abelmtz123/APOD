"use strict";

function getElement(selector) {
    return document.querySelector(selector);
}

// This returns a date string in YYYY-MM-DD format
function getDateString(dt = new Date()) {
    const year = dt.getFullYear();
    const month = String(dt.getMonth() + 1).padStart(2, "0");
    const day = String(dt.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
}

// This gets the picture information from NASA's APOD API
async function getPicture(date) {
    const dateString = getDateString(date);
    const domain = "https://api.nasa.gov/planetary/apod";
    const request = `?api_key=DEMO_KEY&date=${dateString}`;

    const response = await fetch(domain + request);
    const data = await response.json();

    return data;
}

function clear() {
    getElement("#title").textContent = "";
    getElement("#display").textContent = "";
    getElement("#explanation").textContent = "";
    getElement("#msg").textContent = "";
}

function displayPicture(data) {
    if (data.error) {
        getElement("#msg").textContent = data.error.message;
    } else if (data.code) {
        getElement("#msg").textContent = data.msg;
    } else {
        getElement("#title").textContent = data.title;

        const displayDiv = getElement("#display");
        displayDiv.textContent = "";

        if (data.media_type === "image") {
            const img = document.createElement("img");
            img.src = data.url;
            img.alt = data.title;
            img.width = 700;
            displayDiv.appendChild(img);
        } else if (data.media_type === "video") {
            const iframe = document.createElement("iframe");
            iframe.src = data.url;
            iframe.allowFullscreen = true;
            iframe.setAttribute("frameborder", "0");
            displayDiv.appendChild(iframe);
        } else {
            const img = document.createElement("img");
            img.src = "images/notavailable.png";
            img.alt = "Not available";
            img.width = 700;
            displayDiv.appendChild(img);
        }

        getElement("#explanation").textContent = data.explanation;
    }
}

document.addEventListener("DOMContentLoaded", () => {
    const dateTextbox = getElement("#date");

    // This sets the date box to today's date
    dateTextbox.value = getDateString();
    dateTextbox.focus();

    getElement("#view_button").addEventListener("click", async () => {
        clear();

        const dateString = getElement("#date").value;
        const date = new Date(dateString + "T00:00:00");

        if (date.toString() === "Invalid Date") {
            getElement("#msg").textContent = "Please enter a valid date in YYYY-MM-DD format.";
        } else {
            try {
                const data = await getPicture(date);
                displayPicture(data);
            } catch (error) {
                getElement("#msg").textContent = "Unable to retrieve data from NASA.";
            }
        }

        getElement("#date").focus();
    });
});s