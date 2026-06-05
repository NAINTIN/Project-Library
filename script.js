const newBooks = document.getElementById('new');
const showAll = document.getElementById('all')
const myDialog = document.getElementById('my-dialog')
const myForm = document.getElementById('myform')
const allBooks = document.getElementById('all-books')

const myLibrary = []


myForm.addEventListener('submit', (e) => {

    e.preventDefault();

    const title = document.getElementById('title').value
    const author = document.getElementById('author').value
    const year = document.getElementById('year').value
    const pages = document.getElementById('pages').value
    const read = document.getElementById('read').checked
    //all new values is being passed onto here
    addBookToLibrary(title, author, year,pages,read)
    myForm.reset();
    myDialog.close();
    displayBooks();
})

newBooks.addEventListener("click", () => {
    myDialog.showModal();
})


//removing a book from the library
allBooks.addEventListener('click', (e) => {
    if (e.target.classList.contains('delete-btn')) {
        const id = e.target.dataset.id
        const books = myLibrary.findIndex(b => b.id === id) //findIndex finds the number of index
        myLibrary.splice(books, 1)
        displayBooks();
    }
    // toggline the actual object to be read
    if (e.target.classList.contains('toggle-btn')) {
        const id = e.target.dataset.id
        const books = myLibrary.find(b => b.id === id) //find finds the actual object
        books.toggleRead();
        displayBooks();
    }
})


Book.prototype.toggleRead = function () {
    this.read = !this.read
}


function Book(title, author, year,pages,read) {
    this.id = crypto.randomUUID();
    this.title = title;
    this.author = author;
    this.year = year;
    this.read = read;
    this.pages = pages;
}


function addBookToLibrary(title, author, year, pages,isRead) {
    const newBook = new Book(title, author, year, pages,isRead)
    myLibrary.push(newBook)
    displayBooks();
}

myLibrary.push (
    new Book("To kill a Mockinbird", "Harper Lee", 1960, 384),
    new Book("Harry Potter", "J.K Rowling", 1997, 4100),
    new Book("The Hobbit", "J.R.R Tolkien", 1937, 320),
    new Book("Dune", "Frank Herbert", 1965, 800)
);

displayBooks();
//${book.id} ${book.title} ${book.author} ${book.year} ${book.read ? 'Read' : 'Not Read'} 
//   <button class="delete-btn" data-id="${book.id}">Delete</button>
// <button class="toggle-btn" data-id="${book.id}">Read</button></li>`).join('');

function displayBooks() {

    //template for displaying the books as cards
    allBooks.innerHTML = myLibrary.map(book => 
        `<div class="cards">
        <h3>Title: ${book.title}</h3>
        <p>Author: ${book.author}</p>
        <p>Year: ${book.year}</p>
        <p>Pages: ${book.pages}</p>
        <span class="status  ${book.read ? 'read' : 'unread'}">${book.read ? 'Finished Reading' : 'Not Read Yet'}</span>
        <div class="actions">
        <button class="delete-btn" data-id="${book.id}">Delete</button>
        <button class="toggle-btn" data-id="${book.id}">Read</button>
        </div>
        </div>`
    ).join('');

}

