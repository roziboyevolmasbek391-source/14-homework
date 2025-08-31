class BookList {
    constructor(title, author){
        this.title = title;
        this.author = author;
        this.books = []
        this.favoriteBook = "";
    }

    addBook(Title, Author) {
        this.books.push(Title,Author);
    }

    setFavoriteBook(Title) {
        this.favoriteBook = Title;
    }

    
    getBookList(){
        console.log(this.books);
    }

    getFavoriteBook() {
        console.log(this.favoriteBook);
    }
}

let myBooklist = new BookList();

myBooklist.addBook(" O'tgan kunlar", "Abdulla Qodiriy ");
myBooklist.addBook("Alkimyogar ", "Paulo Coelho");
myBooklist.addBook("Mehrobdan chayon", "Abdulla Qodiriy ");

myBooklist.getBooksList();


myBooklist.setFavoriteBook("O'tkan kunlar");
myBooklist.getFavoriteBook();  // "Ustoz tepada gptsz ozim qgan varyant va pasdagi gpt orqali togirlangani"


// class BookList {
//     constructor() {
//         this.books = [];         
//         this.favoriteBook = "";  
//     }

//     addBook(title, author) {
//         this.books.push({ title, author }); 

//     setFavoriteBook(title) {
//         this.favoriteBook = title; 
//     }

//     getBooksList() {
//         this.books.forEach(book => {
//             console.log(`${book.title}, muallif: ${book.author}`);
//         });
//     }

//     getFavoriteBook() {
//         if (this.favoriteBook) {
//             console.log(`Sevimli kitob: ${this.favoriteBook}`);
//         } else {
//             console.log("Sevimli kitob hali tanlanmagan.");
//         }
//     }
// }

// // Foydalanish
// let myBooklist = new BookList();

// myBooklist.addBook("O'tkan kunlar", "Abdulla Qodiriy");
// myBooklist.addBook("Alkimyogar", "Paulo Coelho");
// myBooklist.addBook("Mehrobdan chayon", "Abdulla Qodiriy");

// myBooklist.getBooksList();  

// myBooklist.setFavoriteBook("O'tkan kunlar");
// myBooklist.getFavoriteBook();  



