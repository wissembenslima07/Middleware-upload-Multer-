const express = require('express');
const app = express();

app.use(express.json());

/* ======================
   1️⃣ MIDDLEWARE
====================== */
function authMiddleware(req, res, next) {

    console.log("Middleware exécuté");

    const token = req.headers.authorization;

    if (!token) {
        return res.status(401).send("Accès refusé, token manquant");
    }

    next(); // passer au controller
}


/* ======================
   2️⃣ CONTROLLER
====================== */
function getUsersController(req, res) {

    console.log("Controller exécuté");

    const users = [
        { id: 1, name: "Wissem" },
        { id: 2, name: "Saif" }
    ];

    res.send(users);
}


/* ======================
   3️⃣ ROUTE
====================== */
app.get('/users', authMiddleware, getUsersController);


/* ======================
   4️⃣ SERVER
====================== */
app.listen(3200, () => {
    console.log("Server running on port 3200");
});
