import express from "express";
import cors from 'cors';


const app = express();
app.use(cors({origin:'*'}));
app.use(express.json());


let books = [
  { id: 1, title: 'Clean Code', author: 'Robert Martin' },
  { id: 2, title: 'The Pragmatic Programmer', author: 'Andrew Hunt' },
];
let nextId = 3;

const PORT = process.env.PORT || 3000

app.get('/',(req,res)=>{
    res.json("hello from express app")
})
app.get('/hello/:name',(req,res)=>{
    res.json({message:`hello : ${req.params.name}!`})
})

app.get('/books',(req,res)=>{
    res.json(books)
})
app.get('/books/:id',(req,res)=>{
    const id = Number(req.params.id);
    const book = books.find(b => b.id === id);
    if(!book){
        res.status(404).json({message:`book not found with that ${id} id`})
    }
    res.status(200).json(book)
})

/// POST mehodes 
app.post('/books',(req,res)=>{
    const {title,author} = req.body;
    if(!title || ! author){
        return res.status(400).json({Message: 'title and author are requierd'})
    }
    const newBook = {Id: nextId++ , title, author};
    books.push(newBook);
    res.status(201).json(newBook);
})


//// PUT
app.put('/books/:id',(req,res)=>{
  const id = Number(req.params.id);

  if (Number.isNaN(id)) {
    return res.status(400).json({ message: 'Book id must be a number' });
  }
    const {title,author} = req.body;
    if(!title || !author){
        return res.status(400).json({Message:"title or auther requierd"})
    }
    const index = books.findIndex((b)=> b.id === id);
    if(index === -1){
        return res.status(404).json({message: `book not found with id ${id}`})
    }
    books[index] = {id,title , author}; 
    res.status(201).json(books[index]) 
 

})

//// PATCH
app.patch('/books/:id', (req, res) => {
  const id = Number(req.params.id);

  if (Number.isNaN(id)) {
    return res.status(400).json({ message: 'Book id must be a number' });
  }
  const { title, author } = req.body;
  if (title === undefined && author === undefined) {
    return res.status(400).json({ message: 'Provide title or author to update' });
  }

  const index = books.findIndex((b) => b.id === id);

  if (index === -1) {
    return res.status(404).json({ message: `Book not found with id ${id}` });
  }

  const updates = {};
  if (title !== undefined) updates.title = title;
  if (author !== undefined) updates.author = author;

  books[index] = { ...books[index], ...updates };

  res.json(books[index]);
});

//// DELETE

app.delete('/books/:id',(req,res)=>{
    const id = Number(req.params.id);
    if(Number.isNaN(id)){
        return res.status(400).json({
            Message:'id must be number'
        })
    }
  
    const index = books.findIndex((b)=> b.id === id);
    if(index === -1){
        return res.status(404).json({
            Message:`book not found wiht id ${id}`
        })
    }
    books.splice(index , 1);
    res.status(204).send();
})

app.get('/whoami',(req,res)=>{
    console.log(req.headers);
    res.json({userAgent:req.headers['user-agent']})
})

app.listen(PORT,()=>{
    console.log(`Server is runin on hppt:/localhost:${PORT}`)
})