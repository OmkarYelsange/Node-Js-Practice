// Simple Node.js Server
const http = require("http");
const fs = require("fs");

// Request - Response Method
const requestHandler = (req, res) => {
  console.log(req.url, req.method);

  // Getting User Data by Form
  if (req.url === "/") {
    res.setHeader("Content-Type", "text/html");
    res.write("<html>");
    res.write("<head><title> TITLE </title></head>");
    res.write("<body><h1>WELCOME TO HOME PAGE!</h1><br>");
    res.write('<form action="/submit-details" method="POST">');
    res.write('<label for="name">Name</lable><br>');
    res.write(
      '<input type ="text" name="Username" placeholder="Enter Your Name"/><br>'
    );
    res.write('<label for="gender">Gender</lable><br>');
    res.write('<label for="male">Male</lable>');
    res.write(
      '<input type ="radio" id="male" name="gender" value="male" /><br>'
    );
    res.write('<label for="female">Female</lable>');
    res.write(
      '<input type ="radio" id="female" name="gender" value="female" /><br>'
    );
    res.write('<input type ="submit" value="submit"/>');
    res.write("</form>");
    res.write("</body>");
    res.write("</html>");
    return res.end();
  } else if (
    req.url.toLowerCase() === "/submit-details" &&
    req.method == "POST"
  ) {
    // Reads data from user and stores in file
    const body = []; // To Store the chunk one by one
    req.on("data", (chunk) => {
      // Reading data in chunk
      console.log(chunk);
      body.push(chunk); // 55 73 65 72 6e 61 6d 65 3d 4f 6d 6b 61
    });

    req.on("end", () => {
      const Fullbody = Buffer.concat(body).toString();
      console.log(Fullbody); // Output Username=Omkar+Yelsange&gender=male

      const Params = new URLSearchParams(Fullbody);
      const bodyObj = Object.fromEntries(Params);
      console.log(bodyObj); // { Username: 'Omkar Yelsange', gender: 'male' }
      // Add data in File
      fs.writeFile("User.txt", JSON.stringify(bodyObj), (error) => {
        console.log("Data Written Successfully");
        res.statusCode = 302;
        res.setHeader("Location", "/"); // Redirecting Requests
        return res.end();
      });
    });
  } else {
    res.setHeader("Content-Type", "text/html"); // Default Page View
    res.write("<html>");
    res.write("<head><title> TITLE </title></head>");
    res.write("<body><h1>HELLO HOW ARE YOU!</h1></body>");
    res.write("</html>");
    return res.end();
  }
};

module.exports = requestHandler; // Export the Fn to be used as a module
