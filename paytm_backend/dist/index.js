import express from "express";
import cors from "cors";
import jwt from "jsonwebtoken";
import { UserModel, AccountsModel } from "./db.js";
import zod from "zod";
import { userMiddleWare } from "./middlewares.js";
import mongoose from "mongoose";
const app = express();
app.use(express.json());
app.use(cors());
const signupBody = zod.object({
    username: zod.string().email(),
    firstName: zod.string(),
    lastName: zod.string(),
    password: zod.string()
});
const updateBody = zod.object({
    password: zod.string().optional(),
    firstName: zod.string().optional(),
    lastName: zod.string().optional(),
});
const jwt_seceret = "123123";
app.post("/api/v1/signup", async (req, res) => {
    const { success } = signupBody.safeParse(req.body);
    if (!success) {
        return res.status(411).json({
            message: "Email already taken / Incorrect inputs"
        });
    }
    const username = req.body.username;
    const password = req.body.password;
    const firstName = req.body.firstName;
    const lastName = req.body.lastName;
    let userId;
    try {
        const user = await UserModel.create({
            username: username,
            password: password,
            firstName: firstName,
            lastName: lastName
        });
        userId = user._id;
        res.status(200).json({
            message: "user created"
        });
        await AccountsModel.create({
            userId,
            balance: 1 + Math.random() * 10000
        });
        res.status(200).json({
            message: "account created"
        });
    }
    catch (err) {
        res.status(411).json({
            message: "failed to create account"
        });
    }
});
app.post("/api/v1/signin", async (req, res) => {
    const username = req.body.username;
    const password = req.body.password;
    try {
        const existingUser = await UserModel.findOne({
            "username": username,
            "password": password
        });
        console.log(existingUser);
        if (existingUser) {
            const token = jwt.sign({
                id: existingUser._id.toString()
            }, jwt_seceret);
            res.status(200).json({
                token: token
            });
        }
        else {
            res.status(403).json({
                message: "incorrect credentials"
            });
        }
    }
    catch (err) {
        res.status(500).json({
            message: "server error"
        });
    }
});
app.put("/api/v1/user", userMiddleWare, async (req, res) => {
    const { success } = updateBody.safeParse(req.body);
    if (!success) {
        res.status(411).json({
            message: "Error while updating information"
        });
    }
    try {
        await UserModel.updateOne({ _id: req.userId }, req.body);
        res.status(200).json({
            message: "Updated successfully"
        });
    }
    catch (err) {
        res.status(411).json({
            message: "eror while updating information"
        });
    }
});
app.get("/api/v1/bulk", userMiddleWare, async (req, res) => {
    const filter = req.query.filter || "";
    console.log(filter);
    try {
        const users = await UserModel.find({
            $or: [{
                    firstName: {
                        "$regex": filter
                    }
                }, {
                    lastName: {
                        "$regex": filter
                    }
                }]
        });
        res.status(200).json({
            user: users.map(user => ({
                username: user.username,
                firstName: user.firstName,
                lastName: user.lastName,
                _id: user._id
            }))
        });
    }
    catch (err) {
        res.status(411).json({
            message: "error fetching information"
        });
    }
});
app.get("/api/v1/balance", userMiddleWare, async (req, res) => {
    try {
        const account = await AccountsModel.findOne({
            userId: req.userId
        });
        if (account) {
            res.status(200).json({
                balance: account.balance
            });
        }
        else {
            res.status(411).json({
                message: "account not found"
            });
        }
    }
    catch (err) {
        res.status(411).json({
            message: "error fetching information"
        });
    }
});
app.post("/api/v1/transfer", userMiddleWare, async (req, res) => {
    const session = await mongoose.startSession();
    session.startTransaction();
    const { amount, to } = req.body;
    const account = await AccountsModel.findOne({ userId: req.userId }).session(session);
    if (!account || account.balance < amount) {
        await session.abortTransaction();
        return res.status(400).json({
            message: "Insufficient balance"
        });
    }
    const toAccount = await AccountsModel.findOne({ userId: to }).session(session);
    if (!toAccount) {
        await session.abortTransaction();
        return res.status(400).json({
            message: "Invalid account"
        });
    }
    await AccountsModel.updateOne({ userId: req.userId }, { $inc: { balance: -amount } }).session(session);
    await AccountsModel.updateOne({ userId: to }, { $inc: { balance: amount } }).session(session);
    await session.commitTransaction();
    res.status(200).json({
        message: "Transfer successful"
    });
});
app.listen(3000);
//# sourceMappingURL=index.js.map