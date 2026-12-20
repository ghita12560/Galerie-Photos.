function ajouterTabindex() {
    console.log("La page est chargée");

    var figures = document.querySelectorAll("figure");

    for (var i = 0; i < figures.length; i++) {
        figures[i].setAttribute("tabindex", "0");
    }
}

window.addEventListener("load", ajouterTabindex);

var figures = document.querySelectorAll("figure");

figures.forEach(function(figure) {

    figure.addEventListener("mouseover", function() {
        figure.classList.add("active");
    });

    figure.addEventListener("mouseleave", function() {
        figure.classList.remove("active");
    });

    figure.addEventListener("focus", function() {
        figure.classList.add("active");
    });

    figure.addEventListener("blur", function() {
        figure.classList.remove("active");
    });

});
