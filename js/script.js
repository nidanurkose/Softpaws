const searchForm = document.querySelector(".search-form");
const meetIt = document.querySelector("meet-it");

//!buttons
const searchBtn = document.querySelector("#search-btn");
const meetBtn = document.querySelector("#meet-btn");

searchBtn.addEventListener("click", function() {
    searchForm.classList.toggle("active");
    document.addEventListener("click", function (e) {
        if (
            !e.composedPath().includes(searchBtn) && !e.composedPath().includes(searchForm)
        ) {
          searchForm.classList.remove("active");
        }
    });
});

meetBtn.addEventListener("click", function() {
    meetIt.classList.toggle("active");
    document.addEventListener("click", function (e) {
        if (
            !e.composedPath().includes(meetBtn) && !e.composedPath().includes(meetIt)
        ) {
          meetIt.classList.remove("active");
        }
    });
});

