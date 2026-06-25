const express = require ('express');
const app=express();
const port =process.env.PORT || 8000;

app.get("/",(req,res)=>{
    res.send("Hello from users world !");
})

const users =[
    {id:1, name:'Johon Doe'},
    { id:2, name:'Johon Doe'},
    { id:3, name:'Johon Doe'},
]


app.get("/user",(req, res)=>{
    res.send(users);
})

app.get("/products", (req,res)=>{
    res.send("products are jumping up and up");
})


app.listen(port,()=>{
    console.log(`server is running on port ${port}`)
})

