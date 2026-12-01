const viewLibraryButton = document.getElementById("view-library-button");
const addBookButton = document.getElementById("add-book-button");

viewLibraryButton.addEventListener("click", () => {
    window.location.href = "./view-library/view-library.html"
})

addBookButton.addEventListener("click", () => {
    window.location.href = "./add-book/add-book.html"
})



