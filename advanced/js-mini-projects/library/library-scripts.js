// Code for the library mini project for odin project

// potential for extension: add a sort feature

class Library {
    // Library class because global variables are painful. Not technically what TOP wants, but oh well
    constructor(catalogue, dialog) {
        this.libraryArr = [];
        this.catalogue = catalogue;
        this.dialog = dialog;
    }

    addBookToLibrary(title, author, pages, isRead, isReserved) {
        // function to add a book to the library array
        const newBook = new Book(title, author, pages, isRead, isReserved);
        this.libraryArr.push(newBook);
        this.updateCatalogueDisplay();
    }

    updateCatalogueDisplay() {
        // function to update the catalogue display to match libraryArr
        const textArr = ["Title", "Author", "Pages", "Read", "Reserved"];
        this.catalogue.replaceChildren();
        for (const book of this.libraryArr) {
            const bookCard = document.createElement("div");
            bookCard.classList.add("book-card");

            const bookCardInterior = document.createElement("div");
            bookCardInterior.classList.add("book-card-interior");

            for (let i = 0; i < book.contents.length; i++) {
                const content = book.contents[i];
                const textDiv = document.createElement("div");
                const textString = textArr[i];
                textDiv.textContent = content;
                if (typeof content === "boolean") {
                    textDiv.textContent = content ? "Yes" : "No";
                }
                textDiv.insertAdjacentHTML("afterbegin", "<strong>" + textString + ": </strong>");
                bookCardInterior.appendChild(textDiv);

            }
            const cardButtons = document.createElement("div");

            const toggleReadButton = document.createElement("button");
            toggleReadButton.classList.add("card-button");
            toggleReadButton.textContent = "Read";
            cardButtons.appendChild(toggleReadButton);
            toggleReadButton.addEventListener("click", () => this.toggleBookRead(book.uniqueID));

            const deleteButton = document.createElement("button");
            deleteButton.classList.add("card-button");
            deleteButton.textContent = "Delete";
            cardButtons.appendChild(deleteButton);
            deleteButton.addEventListener("click", () => this.deleteBookButtonPressed(book.uniqueID));

            bookCardInterior.appendChild(cardButtons);

            bookCard.appendChild(bookCardInterior);
            this.catalogue.appendChild(bookCard);
        }
    }

    addBookButtonPressed() {
        // function to handle when the add book button is pressed.
        dialog.showModal();
    }

    deleteBookButtonPressed(bookID) {
        // function to handle when the delete book button is pressed. 
        const delBook = this.libraryArr.find(book => book.uniqueID == bookID);
        this.libraryArr = this.libraryArr.filter(book => book.uniqueID != bookID);
        this.updateCatalogueDisplay();
    }

    toggleBookRead(bookID) {
        // function to toggle if a book has been read or not 
        const togBook = this.libraryArr.find(book => book.uniqueID == bookID);
        togBook.read = !togBook.read;
        togBook.contents = [togBook.title, togBook.author, togBook.pages, togBook.read, togBook.isReserved];
        this.updateCatalogueDisplay();
    }

    submitDialog(form, event) {
        // function to handle closing the dialog
        event.preventDefault(); 
        
        const formData = new FormData(form);
        const data = Object.fromEntries(formData.entries());
        
        const isRead = data["read"] == "on";
        const isReserved = data["reserved"] == "on";
        this.addBookToLibrary(data["title"], data["author"], data["pages"], isRead, isReserved);

        form.reset();
        dialog.close();
        
    }
}


function Book(title, author, pages, read, reserved) {
    // book constructor (using Objects directly I guess)
    if (!new.target) {
        throw Error("You must use the 'new' operator to call the constructor");
    }
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.read = read;
    this.isReserved = reserved;
    this.contents = [this.title, this.author, this.pages, this.read, this.isReserved];
    this.uniqueID = crypto.randomUUID();
}





// MAIN BLOCK: THIS CODE WILL ACTUALLY RUN

if (document.body.classList.contains("library-body")) {
    const catalogue = document.querySelector("#catalogue");
    const dialog = document.querySelector("#dialog");
    const lib = new Library(catalogue, dialog);
    const addBookButton = document.querySelector("#add-book-button");
    addBookButton.addEventListener("click", lib.addBookButtonPressed);
    lib.addBookToLibrary("A Quart of Hugs and Kisses", "Sarah J Maas", "42", true, false);
    const addBookForm = document.querySelector("#add-book-form");
    addBookForm.addEventListener("submit", (event) => lib.submitDialog(addBookForm, event));
}

