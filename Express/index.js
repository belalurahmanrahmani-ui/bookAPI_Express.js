import express from "express";
import cors from 'cors';
import bookRouter from './src/routes/books.routes.js'
import {randomUUID} from "node:crypto"
import helmet from "helmet"; 
import morgan from "morgan";
import systemRouter from "./src/routes/system.routes.js"
const app = express();
app.use(express.static("public"));

morgan.token("id",(req)=>req.id)
app.use(helmet());
app.use(
  cors({
    origin:process.env.CORS_ORIGIN,
  })
);
app.use(express.json({ limit: "10kb" }));

morgan.token("id", (req) => req.id);
morgan.token("time", () => new Date().toISOString());

app.use(requestId);
app.use(
  morgan(":time [:id] :method :url :status :response-time ms - :res[content-length]")
);



app.use('/system',systemRouter);
app.use('/books',bookRouter)
// app.use(notFoundHandler);
// app.use(errorHandler)
function requestId(req,res,next){
    req.id = randomUUID();
    res.set("X-Request-Id",req.id);
    next();
}
function requestTimer(req,res,next){
    const start = Date.now();
  res.on("finish", () => {
  const ms = Date.now() - start;
  console.log(`${req.method} ${req.originalUrl} ${res.statusCode} [${req.id}] - ${ms}ms`);
});
    next();
}

const PORT = process.env.PORT || 3000

app.use((req,res)=>{
    res.status(404).json({
        message:`Route not found ${req.method} ${req.originalUrl}`
    })
})


app.use((err, req, res, next) => {
  const status = err.status ?? 500;

  if (status >= 500) {
    console.error(`[${req.id}]`, err);
  }

  res.status(status).json({
    message: status >= 500 ? "Internal server error" : err.message,
    requestId: req.id,
  });
});
app.listen(PORT,()=>{
    console.log(`Server is runin on hppt:/localhost:${PORT}`)
})