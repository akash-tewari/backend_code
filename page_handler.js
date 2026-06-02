// server.js
const express = require('express');
const bodyParser = require('body-parser');
const admin = require('firebase-admin');
const serviceAccount = require('./key.json'); // Make sure this path is correct and secure

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount)
});

const db = admin.firestore();


const app = express();
const PORT = 3000;

// Use body-parser middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static('public'));



// HTML form
app.get('/', (req, res) => {
    res.sendFile(__dirname + '/index.html');
});

// app.get('/user', async(req,res)=>{
//     try{
//         const userRef=db.collection("users");
//         await userRef.set()
//     }
//     catch(err){

//     }
// })

// To Handle form submission
app.post('/submit', async(req, res) => {
    const data = req.body;
    console.log(data);
    try{
        const userRef=await db.collection("users");
        userRef.add(data);
        res.status(201).json({"message":"Data stored successfully"});
    //     res.send(`<h1 style="text-align: center; 
    // margin-top: 50vh; transform: translateY(-50%);">
    // Form submitted successfully!</h1>`);
    }
    catch(err){
        res.status(400).json({"message":"missing data"});
        console.log(err);
    }
    
    
});

// Server Listen to this PORT
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});