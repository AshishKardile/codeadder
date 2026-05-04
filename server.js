const express = require("express");
const multer = require("multer");
const bodyParser = require("body-parser");
const fs = require("fs");
const path = require("path");

const app = express();
const cors = require('cors');
const PORT = process.env.PORT || 3000;

app.use(bodyParser.json());
app.use(cors());
app.use(express.static("public"));
app.use("/uploads", express.static("uploads"));

// Ensure uploads directory exists
const uploadsDir = path.resolve(__dirname, "uploads");
if (!fs.existsSync(uploadsDir)) {
    fs.mkdirSync(uploadsDir, { recursive: true });
}

// Redirect root
app.get("/", (req, res) => {
    res.redirect("/code4impact");
});

app.get("/code4impact", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "index.html"));
});

// Storage
const storage = multer.diskStorage({
    destination: uploadsDir,
    filename: (req, file, cb) => {
        cb(null, Date.now() + "-" + file.originalname);
    }
});

const upload = multer({ storage });

// Upload
app.post("/upload", upload.single("file"), (req, res) => {
    if (!req.file) return res.status(400).json({ success: false, error: "No file uploaded" });
    res.json({ success: true, filename: req.file.filename });
});

// List files
app.get("/files", (req, res) => {
    fs.readdir(uploadsDir, (err, files) => {
        if (err) return res.json([]);
        files = files.filter(f => !f.startsWith('.')).sort();
        res.json(files);
    });
});

// Open file
app.get("/file/:name", (req, res) => {
    const requested = req.params.name;
    const filePath = path.resolve(uploadsDir, requested);
    // Prevent directory traversal
    if (!filePath.startsWith(uploadsDir + path.sep) && filePath !== uploadsDir) {
        return res.status(400).send('Invalid file');
    }
    fs.access(filePath, fs.constants.R_OK, (err) => {
        if (err) return res.status(404).send('File not found');
        res.sendFile(filePath);
    });
});

app.listen(PORT, "0.0.0.0", () => {
    console.log(`Running on http://0.0.0.0:${PORT}`);
});