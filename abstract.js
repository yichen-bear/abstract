function showSearch(){
    const uptitleLeft = document.querySelector(".uptitleleft");
    const uptitleRight = document.querySelector(".uptitleright");
    const clickSearch = document.querySelector(".clicksearch");

    uptitleLeft.style.display = "none";
    uptitleRight.style.display = "none";
    clickSearch.style.display = "flex";
}

function hideSearch(){
    const uptitleLeft = document.querySelector(".uptitleleft");
    const uptitleRight = document.querySelector(".uptitleright");
    const clickSearch = document.querySelector(".clicksearch");

    uptitleLeft.style.display = "flex";
    uptitleRight.style.display = "flex";
    clickSearch.style.display = "none";
}

function bigSearch(){
    const search = document.querySelector("#search");

    search.style.width = "35px";
    search.style.height = "35px";
}

function smallSearch(){
    const search = document.querySelector("#search");

    search.style.width = "30px";
    search.style.height = "30px";
}

function toggleCatagory() {
    const clickcatagory = document.querySelector(".clickcatagory");
    const showcata = document.querySelector("#showcata");
    const hidecata = document.querySelector("#hidecata");

    if (clickcatagory.style.display === "block") {
        // 如果下拉選單已經顯示，就隱藏它
        clickcatagory.style.display = "none";
        // 隱藏 clickcatagory.png，顯示 category.png
        hidecata.style.display = "none";
        showcata.style.display = "block";
    } else {
        // 如果下拉選單是隱藏的，就顯示它
        clickcatagory.style.display = "block";
        // 隱藏 category.png，顯示 clickcatagory.png
        showcata.style.display = "none";
        hidecata.style.display = "block";
    }
}

function colorChangein(){
    const searchContainer = document.querySelector(".search-container");
    const arrow = document.querySelector(".arrow");

    searchContainer.style.color = "#4c5fd5";
    arrow.style.color = "#4c5fd5";
}

function colorChangeout(){
    const searchContainer = document.querySelector(".search-container");
    const arrow = document.querySelector(".arrow");

    searchContainer.style.color = "black";
    arrow.style.color = "black";
}

function colorDark(){
    const abstract = document.querySelector("#abstract");
    
    abstract.style.color = "#dadbf1";
}

function colorDarkback(){
    const abstract = document.querySelector("#abstract");
    
    abstract.style.color = "white";
}

function showUnderline(){
    const helpcenter = document.querySelector("#center");

    helpcenter.style.textDecoration = "underline";
}

function hideUnderline(){
    const helpcenter = document.querySelector("#center");

    helpcenter.style.textDecoration = "none";
}
