const express = require("express");

const cookieParser = require("cookie-parser");
require("dotenv").config();
console.log("JWT Secret loaded:", !!process.env.JWT_SECRET);
const app = express()

const PORT = process.env.PORT || 3000;
app.use(express.json())
app.use(cookieParser())



/**
 * - Routes required
 */
const authRouter = require("./src/routes/auth.routes")
const accountRouter = require("./src/routes/account.routes")
const transactionRoutes = require("./src/routes/transaction.routes")

/**
 * - Use Routes
 */

app.use("/api/auth", authRouter)
app.use("/api/accounts", accountRouter)
app.use("/api/transactions", transactionRoutes)
const connectToDB = require("./src/config/db")

connectToDB();

app.get("/", (req, res) => {
    res.send("Ledger Service is up and running")
})



app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`)
})