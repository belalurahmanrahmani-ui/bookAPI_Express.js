import { json, Router } from "express";
import { requiredApiKey } from "../../middlewares/requireApiKey.js";

const router = Router();


let books=[
    {id:1,title:"Clean Code ", author:"Belal Khan "},
    {id:2,title:"Wow", author:"jan Khan "}
]
let nextIndex = 3;
router.get('/',(req,res)=>{
    res.json(books)
});
router.get('/:id',(req,res)=>{
    const id = Number(req.params.id);
    if(Number.isNaN(id)){
        return res.status(400).json({message:"Book id must be a number"})
    }
    const book = books.find((b)=> b.id === id)
    if(!book){
        return res.status(400).json({message:`book not found with that ${id}`})

    }
    res.json(book)
})

/// post
router.post('/',(req,res)=>{
  const {title,author} = req.body;
  if(!title || !author){
    return res.status(400).json({message:"titile or author are requierd"})
  }
  const newBook = {id:nextIndex++,title, author}
  books.push(newBook);
  res.status(201).json(newBook)
});

/// put 
router.put('/:id',(req,res)=>{
    const id = Number(req.params.id);
    if(Number.isNaN(id)){
        return res.status(400).json({message:"id must be number"})
    }

    const {title,author} = req.body;
    if(!title || !author){
        return res.status(400).json({message:"title or author requierd"})
    }
    const index = books.findIndex((b) => b.id === id);
  if (index === -1) {
    return res.status(404).json({ message: `Book not found with id ${id}` });
  }
    books[index] = {id,title , author}
    res.json(books[index]);
    
});

/// Patch

router.patch('/:id',(req,res)=>{
    const id = Number(req.params.id);
    if(id.isNaN){
        return res.status(400).json({message:"id must be number"})
    }
    const {title,author} = req.body;
    if(title === undefined && author === undefined){
        return res.status(400).json({message:"Provide title or author to update "})
    }
    const index = books.findIndex((b)=> b.id === id);
    if(index === -1){
        return res.status(404).json({message:`book is not found with that id ${id}`})
    }
    const update={}
    if(title !== undefined) update.title =title;
    if(author !== undefined) update.author = author
    books[index] = {...books[index],...update}
    res.json(books[index])
})

/// delelte

router.delete('/:id',requiredApiKey,(req,res)=> {
    const id = Number(req.params.id);
     if (Number.isNaN(id)) {
    return res.status(400).json({ message: "Book id must be a number" });
  }
  const index = books.findIndex((b)=> b.id === id)
  if(index === -1){
    return res.status(404).json({message:`book not found with that id ${id}`})
  }

  books.splice(index, 1);
  res.status(204).send();
})

export default router;