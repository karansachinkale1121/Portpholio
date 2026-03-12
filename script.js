document.querySelectorAll(".project").forEach(project => {

project.addEventListener("mouseover", () => {

project.style.boxShadow = "0 0 20px #38bdf8";

});

project.addEventListener("mouseout", () => {

project.style.boxShadow = "none";

});

});