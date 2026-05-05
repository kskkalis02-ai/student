const express = require('express');
const multer = require('multer');
const path = require('path');

const router = express.Router();

// Set up storage for uploaded files
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, path.join(__dirname, '../../uploads'));
    },
    filename: (req, file, cb) => {
        cb(null, Date.now() + path.extname(file.originalname));
    }
});

// Initialize upload variable
const upload = multer({ storage: storage });

// Route for file uploads
router.post('/upload', upload.array('files'), (req, res) => {
    if (!req.files) {
        return res.status(400).send('No files were uploaded.');
    }
    res.status(200).send('Files uploaded successfully.');
});

module.exports = router;