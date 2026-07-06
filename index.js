

// Express .js deye aii ta kora hoyca


const express = require ('express');
const app=express();
const cors = require('cors');
const port =process.env.PORT || 8000;

//Middleware
app.use(cors());
app.use(express.json());

app.get("/",(req,res)=>{
    res.send("Hello from users world !");
})

const users =[
    {id:1, name:'Johon Doe', email:'jahidsharuar2021@gmail.com'},
    { id:2, name:'Jahid Hasan' ,email:'jahidsharuar2021@gmail.com'},
    { id:3, name:'Ashikur Rahman', email:'jahidsharuar2021@gmail.com'},
]


app.get("/users",(req, res)=>{
    res.send(users);
})

app.post ('/users',(req,res)=>{
    console.log('data in the request',req.body);

    const newUser = req.body;
    newUser.id = users.length + 1;
    users.push(newUser);

    res.send({ success:true, data:newUser, message:'post method is working'});

})

app.get("/products", (req,res)=>{
    res.send("products are jumping up and up");
})


app.listen(port,()=>{
    console.log(`server is running on port ${port}`)
})

