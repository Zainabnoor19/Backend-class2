const express = require('express')
const port = 5000;
const app = express()

app.listen(port,(req,res) => {
    console.log('Server is running at port number ${port}');
})

app.get('/users',(req,res) => {
    res.send("Hello User")
    console.log("Error in get request of users ----> ",req);
    
})

app.get('/about',(req,res) => {
    res.json({
        status:800,
        data : [
           {
             name : "Mango",
             type : "Fruit"
           },
           {
            name : "Milk",
            type : "Dairy Product" 
           },
           {
            messageText : "Success",
           }
        ]
    })
    console.log("Error in get request of about ----- > ",req);  
})

