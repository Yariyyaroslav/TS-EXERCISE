class Book {
    constructor(public title: string,
                public author: string,
                public year: number
    ) {}
    getBookInfo(): string {
        return `${this.title} ${this.author} ${this.year}`;
    }
}

class EBook extends Book {
    constructor(title: string, author: string, year: number, public fileSize: number) {
        super(title, author, year);
    }
    override getBookInfo(): string {
        return `${super.getBookInfo()}, ${this.fileSize}`;
    }
}

class Library{
    private _books: (Book | EBook)[];
    constructor() {
        this._books = [];
    }
    static generateId(): number{
        return Math.random()*100;
    }
    addBook(book: Book | EBook) {
        this._books.push(book);
    }
    listAllBooks(){
        if(this._books.length === 0){
            console.log('Empty')
            return;
        }
        this._books.forEach(book => {
            console.log(book.getBookInfo());
        })
    }
    get totalBooksCount(): number{
        return this._books.length;
    }
    findByAuthor(author: string): (Book | EBook)[]{
        return this._books.filter(b => b.author.toLowerCase() === author.toLowerCase());
    }

}

const lib = new Library();
console.log(`ID`+ Library.generateId());
lib.addBook(new Book("Місто", "Підмогильний", 1927));
lib.addBook(new EBook("451° за Фаренгейтом", "Бредбері", 1953, 5));
lib.listAllBooks();
console.log('Count', lib.totalBooksCount);
console.log('Find books', lib.findByAuthor('Бредбері'));
