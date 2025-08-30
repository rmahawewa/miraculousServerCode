const express = require("express");
const connectDB = require("./config/database.js");
const cookieParser = require("cookie-parser");
const cors = require("cors");
const http = require("http");
require("dotenv").config();
const authRouter = require("./routes/auth.js");
const userRouter = require("./routes/user.js");
const initializeSocket = require("./utils/socket.js");

const app = express();
const corsOptions = { origin: "http://localhost:5174", credentials: true };

app.use(cors(corsOptions));
app.use(express.json());
app.use(cookieParser());

app.use("/", authRouter);
app.use("/", userRouter);

const server = http.createServer(app);
initializeSocket(server);

connectDB()
	.then(() => {
		console.log("Database connection established");
		server.listen(process.env.PORT, () => {
			// replaced app with server
			console.log("Server is successfully listening on port 1111 ...");
		});
	})
	.catch((err) => {
		console.error(err.message);
	});
