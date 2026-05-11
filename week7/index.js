const express = require("express");
const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
const { z } = require("zod");

const {UserModel, TodoModel} = require("./db");
const app = express();
app.use(express.json());
mongoose.connect("mongodb+srv://sohamagarwal50_db_user:JKovnPBgUexbRvZR@cluster0.tgxpmb.mongodb.net/week7");

app.post("/signup", async function (req, res) {
    const reqBody = z.object({
        email: z.email(),
        password : z.string().min(3).max(100),
        name: z.string().min(3).max(100),
    }); 
    const parseDataWithSuccess = reqBody.safeParse(req.body);
    if(!parseDataWithSuccess.success){
        res.json({
            message : "Incorrect data format",
            error : parseDataWithSuccess.error,
        });
    }
    const email = req.body.email;
    const password = req.body.password;
    const name = req.body.name;
    const hashedPassword = await bcrypt.hash(password,5);
    try{
        await UserModel.create({
            email: email,
            password: hashedPassword,
            name: name,
        });
    }
    catch(error){
        return res.json({
            message : "User already exists!",
        });
    }
    res.json({
        message : "You are signed up!",
    })
});
app.post("/signin", async function (req, res) {
    // Get the email and password from the request body
    const email = req.body.email;
    const password = req.body.password;

    // Find the user with the given email
    const user = await UserModel.findOne({
        email: email,
    });

    // If the user is not found, send an error message to the client
    if (!user) {
        return res.status(403).json({
            message: "Invalid Credentials!",
        });
    }

    // Compare the password with the hashed password using the bcrypt.compare() method
    const passwordMatch = await bcrypt.compare(password, user.password);

    // If the user password matches
    if (passwordMatch) {
        // Create a JWT token using the jwt.sign() method
        const token = jwt.sign(
            {
                id: user._id.toString(),
            },
            JWT_SECRET
        );

        // Send the token to the client
        res.json({
            token: token,
            message: "You are signed in!",
        });
    } else {
        // If the user is not found, send an error message to the client
        res.status(403).json({
            message: "Invalid Credentials!",
        });
    }
});
const jwt = require("jsonwebtoken");
const JWT_SECRET = "hellobacchomajaloclasska";
function auth(req, res, next) {
    // Get the token from the request headers
    const token = req.headers.token;
    const decodedData = jwt.verify(token, JWT_SECRET);
    if (decodedData) {
        // Set the userId in the request object
        req.userId = decodedData.id;
        next();
    } else {
        // If the token is invalid, send an error message to the client
        res.status(403).json({
            message: "Incorrect Credentials!",
        });
    }
}
app.post("/todo", auth, async function (req, res) {
    // Get the userId from the request object
    const userId = req.userId;

    // Get the title, and done from the request body
    const title = req.body.title;
    const done = req.body.done;

    // Create a new todo using the TodoModel.create() method
    await TodoModel.create({
        userId,
        title,
        done,
    });

    // Send a response to the client
    res.json({
        message: "Todo created",
    });
});
app.get("/todo", auth, async function (req, res) {
    // Get the userId from the request object
    const userId = req.userId;

    // Find all the todos with the given userId
    const todos = await TodoModel.find({
        userId,
    });

    // Send the todos to the client
    res.json({
        todos,
    });
});

app.listen(3000, () => console.log("Server running on port 3000"));