//Core Module
// const http = require ('http'); // No need in Express

//External Module
const express = require ('express');

//Local Module
const requestHandler = require ('./app1');

const app = express();

//Adding Middleware
app.get('/',(req,res,next) => { // Accept only '/' path request
  console.log("First Middleware", req.url, req.method);
  res.send("<p>Welcome!</p>"); //Ends the call
  next();
});

app.post('/submit-details',(req,res,next) => { // Accept only /submit-details request with post method
  console.log("Second Middleware", req.url, req.method);
    res.send("<p>How are You!</p>");
    next();
});

app.use('/',(req,res,next) => { // Accept all request as'/'
  console.log("Another Middleware", req.url, req.method);
    // res.send("<p>How are You!</p>");
    // next();
});

const PORT = 3001;
// server.listen(PORT, () => {
//   console.log(`Server is running on address http://localhost:${PORT}`);
// });

app.listen(PORT, () => {
  console.log(`Server is running on address http://localhost:${PORT}`);
});