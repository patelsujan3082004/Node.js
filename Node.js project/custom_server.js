const http = require("http");
const fs = require("fs");
const path = require("path");

const PORT = 5001;

const server=http.createServer((req,res)=>{

    console.log("url is",req.url);

    let filepath="";

    if(req.url == "/"){
        filepath=path.join(__dirname,"index.html")
    }
    else if(req.url == "/about"){
        filepath=path.join(__dirname,"/about.html")
    }    
    else{
        res.end("<h1>page not found</h1>")
    }

    fs.readFile(filepath, (err, data) => {
    if (err) {
      
      res.end("Server Error");
    } else {
      
      res.end(data);
    }
  });
})


server.listen(PORT,()=>{
    console.log(`server running at http://localhost:${PORT}`);
    
})