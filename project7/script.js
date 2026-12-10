function showNav(){
    document.getElementById("navitems").classList.add("open");
    document.querySelector("header").classList.add("menu-open");
}

function hideNav(){
    document.getElementById("navitems").classList.remove("open");
    document.querySelector("header").classList.remove("menu-open");
}