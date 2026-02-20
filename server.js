const express = require('express');
const multer = require('multer');

const app = express();

app.use(express.json());

/* ======================
   1️⃣ AUTH MIDDLEWARE
====================== */
function authMiddleware(req, res, next) {

    console.log("Auth middleware exécuté");

    const token = req.headers.authorization;

    if (!token) {
        return res.status(401).send("Token manquant");
    }

    next();
}

/* ======================
   2️⃣ CONFIGURATION MULTER
====================== */

const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, 'uploads/'); // dossier
    },
    filename: function (req, file, cb) {
        cb(null, Date.now() + '-' + file.originalname);
    }
});

const upload = multer({ storage: storage });

/* ======================
   3️⃣ CONTROLLER
====================== */
function uploadController(req, res) {

    console.log("Controller exécuté");

    if (!req.file) {
        return res.status(400).send("Aucun fichier envoyé");
    }

    res.send({
        message: "Fichier uploadé avec succès",
        file: req.file
    });
}

/* ======================
   4️⃣ ROUTE
====================== */
app.post(
    '/upload',
    authMiddleware,          // 1️⃣ middleware auth
    upload.single('photo'),  // 2️⃣ middleware upload
    uploadController         // 3️⃣ controller
);

/* ======================
   5️⃣ SERVER
====================== */
app.listen(3100, () => {
    console.log("Server running on port 3100");
});