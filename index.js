const { log } = require("console");
const server = require("http") //import http ...http ek package hy
const url = require("url") //import url .... url bhi ek package hy

const ser = server.createServer((req,res) => {
    console.log("req.url --- >",req.url);
    if(req.url == "/"){
        res.write("Hello Zainab");
        res.end()
    }
    else{
        res.write("Sorry not found");
        res.end()
    }
})

// listen >>-- Server ko run krta hy
ser.listen(9000, "127.0.0.1", (req,res) => {
    console.log("Server is running at port 7000");
    
})