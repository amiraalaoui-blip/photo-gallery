
function showPhoto(photo) {
    photo.classList.add("active");

    var caption = photo.querySelector("figcaption");

    document.getElementById("message").textContent =
        "You selected: " + caption.textContent;
}

function hidePhoto(photo) {
    photo.classList.remove("active");

    document.getElementById("message").textContent =
        "Welcome to my photo gallery!";
}

// Add tabindex to all figures when the page loads
function addTabFocus() {
    console.log("Page loaded successfully!");

    var figures = document.querySelectorAll("figure");

    for (var i = 0; i < figures.length; i++) {
        figures[i].setAttribute("tabindex", "0");
    }
}

window.addEventListener("load", addTabFocus);
