import mongoose, { model, Schema } from "mongoose";
try {
    await mongoose.connect("mongodb+srv://sohamagarwal50_db_user:WHngN7Hsx9X1eSvA@cluster0.qfqz48j.mongodb.net/paytm");
    console.log("db connected sucessfully");
}
catch (err) {
    console.log("error connection to db");
}
const UserSchema = new Schema({
    username: { type: String, unique: true },
    password: String,
    firstName: String,
    lastName: String
});
const accountSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId, // Reference to User model
        ref: 'User',
        required: true
    },
    balance: {
        type: Number,
        required: true
    }
});
export const UserModel = model("User", UserSchema);
export const AccountsModel = model("Accounts", accountSchema);
//# sourceMappingURL=db.js.map