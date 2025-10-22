// SPA handling

const menuOptions = document.querySelectorAll("nav > a");
menuOptions.forEach(option => {
    // listen for click on each menuoption
    option.addEventListener("click", function(){
        // when clicked, remove class currentPage from each menuoption
        menuOptions.forEach(option => {
            option.classList.remove("currentPage");
        })
        // add class currentPage to the clicked menuoption
        this.classList.add("currentPage")

        // get the clicked menuoptions data-page value
        const clickedPage = this.getAttribute("data-page")
        document.querySelector(`.${clickedPage}`).classList.remove("hidden")
        document.querySelectorAll(`.page:not(.${clickedPage})`).forEach(page => {
            page.classList.add("hidden");
        })
    })
    
});

// const newReleaseBtn = document.querySelector(".newReleaseBtn");
// newReleaseBtn.addEventListener("click", function(){
//     document.querySelectorAll(".page").forEach(page => {
//         console.log("page", page);
//         page.classList.add(".hidden");
//     });
    
    
    
// })