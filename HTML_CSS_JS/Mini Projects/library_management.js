class Library{
    constructor(){
        this.books = []
    }

   addBook(title,author,copies){
        let bookexists = false;
        
        for(let i of this.books){
            if(i.title === title){
                console.log("This book is already present in the library.");
                console.log("Updating stock.");
                i.copies += copies;
                bookexists = true
                break;
            }
        }

        if(!bookexists){
            this.books.push({title,author,copies})
            console.log("New book added to the library")
        }
   }

   showBooks(){
        for(let book of this.books){
            console.log(`- ${book.title} by ${book.author} and ${book.copies} copies left`)
        }
   }

   borrowBook(title,quantity){
    for (let book of this.books) {
        if(book.title === title && book.copies > quantity){
            console.log(`Book borrowed = ${book.title}, Quantity = ${quantity}`)
            book.copies -= quantity
        }
        else{
            console.log("Book is not available to Borrow.....")
            break;
        }
        break;
    }
   }


   returnBook(title,quantity){
    let bookFound = false
    for (const book of this.books) {
        if (title === book.title) {
            bookFound = true 
            console.log(`Book returned ${title}, Copies returned = ${quantity}`)
            book.copies+=quantity;
            break;
        }
    }

    if(!bookFound){
        console.log("This book is never the part of the library")
    }
   }


   deleteBook(title){
    let bookexists = false

    for (const index in this.books) {
        for (const book of this.books) {
            if(title === book.title){
                bookexists=true
                console.log(`Deleting book ${title}.....`);
                console.log("Successfully deleted")
                this.books.splice(index,1)
            }
        }

        if(!bookexists){
            console.log("this book is not the part of the library")
        }
        }
    }

}


let lib = new Library()
lib.addBook("Atomic Habits", "James Clear", 2);
// lib.borrowBook("Atomic Habits", 1);  
// lib.borrowBook("Deep Work", 1);       
// lib.borrowBook("Atomic Habits", 5);   

lib.returnBook("Atomic Habits", 4)

lib.deleteBook("Atomic Habits")
lib.showBooks();                    