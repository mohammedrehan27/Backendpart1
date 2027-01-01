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

const app = express();
const PORT = 8000;

// Middleware runs in the order it is registered. CORS and JSON parsing must
// happen before routes so their behavior is available to every endpoint.
app.use(cors());
app.use(express.json());

// A custom middleware can inspect a request and continue the chain with next().
app.use((req, res, next) => {
  const startedAt = Date.now();
  console.log(`${req.method} ${req.originalUrl}`);

  // The finish event runs after the response is sent, so the final status is known.
  res.on("finish", () => {
    console.log(`${req.method} ${req.originalUrl} ${res.statusCode} ${Date.now() - startedAt}ms`);
  });

  res.setHeader("X-Request-Received-At", new Date().toISOString());
  next();
});

app.get("/", (req, res) => {
  res.json({ message: "welcome to our home001 page" });
});

app.post("/", (req, res) => {
  const body = req.body;
  console.log(body);
  res.send(body);
});

app.get("/about", (req, res) => {
  res.send("welcome to our about page001");
});

// Middleware passed to one route runs only for that route, before its handler.
const logSearchQuery = (req, res, next) => {
  console.log(req.query);
  next();
};

app.get("/search", logSearchQuery, (req, res) => {
  res.send("welcome to our search page");
});

// A 404 handler is middleware too; it runs only when no route matched.
app.use((req, res) => {
  res.status(404).send(`
    <h1>Oops!</h1>
    <p>We can't seem to find the page you are looking for</p>
    <a href="/">back home</a>
  `);
});

// Error middleware has four parameters and belongs after routes and the 404 handler.
app.use((err, req, res, next) => {
  if (res.headersSent) {
    return next(err);
  }

  console.error(err);
  const statusCode =
    Number.isInteger(err.status) && err.status >= 400 && err.status < 600
      ? err.status
      : 500;

  res.status(statusCode).json({
    message: statusCode === 500 ? "Internal server error" : err.message,
  });
});

app.listen(PORT, () => {
  console.log(`server is running on port ${PORT}`);
});

