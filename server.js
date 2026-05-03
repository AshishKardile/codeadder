const express = require("express");
const multer = require("multer");
const bodyParser = require("body-parser");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(bodyParser.json());
app.use(express.static("public"));
app.use("/uploads", express.static("uploads"));

// Redirect root
app.get("/", (req, res) => {
    res.redirect("/code4impact");
});

app.get("/code4impact", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "index.html"));
});

// Storage
const storage = multer.diskStorage({
    destination: "uploads/",
    filename: (req, file, cb) => {
        cb(null, Date.now() + "-" + file.originalname);
    }
});

const upload = multer({ storage });

// Upload
app.post("/upload", upload.single("file"), (req, res) => {
    res.json({ success: true });
});

// List files
app.get("/files", (req, res) => {
    fs.readdir("uploads", (err, files) => {
        if (err) return res.json([]);
        res.json(files);
    });
});

// Open file
app.get("/file/:name", (req, res) => {
    res.sendFile(path.join(__dirname, "uploads", req.params.name));
});

app.listen(PORT, "0.0.0.0", () => {
    console.log("Running...");
});