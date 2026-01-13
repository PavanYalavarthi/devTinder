const express = require("express");
const connectDB = require("./config/database");
const User = require("./schema/user");
const app = express();

app.use(express.json());

app.post("/signup", async (req, res) => {
  const user = new User(req.body);
  try {
    await user.save();
    res.send("User Added");
  } catch (err) {
    res.status(400).send(`Error :  ${err.message}`);
  }
});

app.get("/users/:userId", async (req, res) => {
    const userId = req.params.userId;
    try {
        const user = await User.findById(userId);
        if (user == null) {
            res.status(404).send(`User with id ${userId} is not found`);
        }
        res.send(user);
    } catch (err) {
        res.status(400).send(`Error :  ${err.message}`);
    }
});

app.delete("/users/:userId", async (req, res) => {
    const userId = req.params.userId;
    try {
        const user = await User.findByIdAndDelete(userId);
        res.send(`User with id ${userId} deleted successfully`);
    } catch (err) {
        res.status(400).send(`Error :  ${err.message}`);
    }
});

app.patch("/users/:userId", async (req, res) => {
    const userId = req.params.userId;
    const data = req.body
    try {
        const user = await User.findByIdAndUpdate(userId, data);
        res.send(`User with id ${userId} updated successfully`);
    } catch (err) {
        res.status(400).send(`Error :  ${err.message}`);
    }
});

connectDB().then( () => {
    console.log("DB successfully connected");
    const server = app.listen("8080", () => {
        const port = server.address().port;
        console.log(`Server listenning on port : ${port}`)
    })
})
