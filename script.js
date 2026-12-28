function showPhoto(figure) {

    var image = figure.querySelector("img");
    var imageDiv = document.getElementById("image");

    imageDiv.style.backgroundImage = "url('" + image.src + "')";
    imageDiv.style.backgroundSize = "cover";
    imageDiv.style.backgroundPosition = "center";
    imageDiv.style.backgroundRepeat = "no-repeat";

    imageDiv.textContent = image.alt;

    figure.classList.add("active");
}

function hidePhoto(figure) {

    var imageDiv = document.getElementById("image");

    imageDiv.style.backgroundImage = "url('')";

    imageDiv.textContent = "Hover over an image below to display here.";

    figure.classList.remove("active");
}

function addTabIndex() {

    var figures = document.querySelectorAll("figure");

    for (var i = 0; i < figures.length; i++) {
        figures[i].setAttribute("tabindex", "0");
    }
}

window.addEventListener("load", addTabIndex);
