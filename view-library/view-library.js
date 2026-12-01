const backButton = document.getElementById("back-button");
const bookList = document.getElementById("book-list");
const message = document.getElementById("message");

backButton.addEventListener("click", () => {
    window.location.href = "../index.html"
})

async function showBooks() {
    const books = await window.electronAPI.viewLibrary();

    if (books.length === 0) {
        message.textContent = "No books added yet.";
        return;
    }

    books.forEach(book => {
        const entry = document.createElement("div");
        entry.textContent = book.title + " by " + book.author;
        bookList.appendChild(entry);
    });
}

showBooks();