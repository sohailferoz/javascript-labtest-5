let image = document.getElementById("myImage");
let showBtn = document.getElementById("showBtn");
let hideBtn = document.getElementById("hideBtn");

showBtn.onclick = function () {
    image.style.display = "block";
    showBtn.style.display = "none";
    hideBtn.style.display = "inline";
};

hideBtn.onclick = function () {
    image.style.display = "none";
    showBtn.style.display = "inline";
    hideBtn.style.display = "none";
};