const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const dotenv = require("dotenv");

const app = express();
dotenv.config();

// ✅ CORS ko sahi se setup karo
app.use(
  cors({
    origin: "http://localhost:5173",
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true, // cookie allow karega
  })
);

app.use(express.json());
app.use(cookieParser());

// ✅ routes import
const connecttodb = require("./util/db");
const userroutes = require("./route/routes");
const notesroutes = require("./route/notes.routes");

app.use("/", userroutes);
app.use("/data", notesroutes);

app.listen(process.env.PORT, () => {
  console.log(`Server is running on port ${process.env.PORT}`);
  connecttodb();
});
