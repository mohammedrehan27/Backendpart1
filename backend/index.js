// import http from "http";
// const PORT=5000;
// const server =http.createServer((req,res)=>{
//    if(req.url== "/"){
//     res.end("welcome to our home page")
//    }
//    else if(req.url =="/about"){
//     res.end("welcome to our about page")
//    }
//    else{
//     res.end(`
//     <h1>Oops!</h1>
//     <p>We can't seem to find the page you are looking for</p>
//     <a href="/">back home</a>
//     `)
//    }
// })
// server.listen (PORT,()=>{
//     console.log(`server is running on port ${PORT}`)
// })

import express from "express";
import cors from "cors";

const app=express();
app.use(cors())
const PORT=8000;
app.use(express.json())
app.get("/",(req,res)=>{
    res.json({ message: "welcome to our home001 page" })
})
app.post("/",(req,res)=>{
    let body=req.body;
    console.log(body);
    res.send(body)
})
app.get("/about",(req,res)=>{
    res.send("welcome to our about page001")
} )
app.get("/search",(req,res)=>{
    console.log(req.query)
    res.send("welcome to our search page")
})
app.use((req,res)=>{
    res.send(`
    <h1>Oops!</h1>
    <p>We can't seem to find the page you are looking for</p>
    <a href="/">back home</a>
    `)
})  

app.listen(PORT,()=>{
    console.log(`server is running on port ${PORT}`)
})

