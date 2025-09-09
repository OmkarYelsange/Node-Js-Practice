// External Module
const express = require('express');
const bodyParser = require('body-parser');

const app = express();

app.use(bodyParser.urlencoded());

app.use( (req,res,next) => {
    console.log("First Dummy Middleware", req.url, req.method);
    next();
});

app.use( (req,res,next) => {
    console.log("Second Dummy Middleware", req.url, req.method);
    next();
});

app.use( (req,res,next) => {
    console.log("Third Middleware", req.url, req.method);
    // res.send("Welcome Client!");
    next();
});

app.get("/", (req,res,next) => {
    console.log("Handling / for GET", req.url, req.method);
    res.send("Welcome Client!");
    next();
});

app.get("/contact-us", (req,res,next) => {
    console.log("Handling Contact Request", req.url, req.method);
    res.send(`
        <h1>Enter Your Details Here</h1>
        <form action = "/contact-us" method = "POST">
        <input type = "text" name = "name" placeholder = " Enter Your Name " />
        <input type = "email" name = "email" placeholder = " Enter Your Email " />
        <input type = "submit" value="Submit" />
        </form>
        `);
});

app.post("/contact-us", (req,res,next) => {
    console.log("Handling /contact-us for GET", req.url, req.method, req.body);
    res.send("We Will Contact You Shortly!");
    // next();
});

PORT = 3001;
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});