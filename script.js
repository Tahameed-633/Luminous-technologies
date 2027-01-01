const heading=document.querySelector("#hero-title");
let is_original=true;
function ToggleHeading(){
    if(is_original)
{
    heading.textContent="WELCOME TO LUMINOUS TECHNOLOGIES";
    heading.style.color="orange";
    is_original=false;
}
else
{
    heading.innerHTML="POWERING CONSTRUCTION<br>WITH PRECISION";
    heading.style.color="white";
    is_original=true;
}

}
setInterval(ToggleHeading,3000);

const menuToggle = document.querySelector("#menu-toggle");
const navLinks = document.querySelector("#nav-links");

menuToggle.addEventListener("click", function() {

    navLinks.classList.toggle("open");

    if (navLinks.classList.contains("open")) {
        menuToggle.textContent = "✕";
    } 
    else {
        menuToggle.textContent = "☰";
    }

});