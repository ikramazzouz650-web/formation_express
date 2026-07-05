/*import express from "express"
import mongoose from "mongoose"
// Source - https://stackoverflow.com/a/79892633
// Posted by Xoosk
// Retrieved 2026-02-26, License - CC BY-SA 4.0

import { setServers } from "node:dns/promises";
setServers(["1.1.1.1", "8.8.8.8"]);

const app = express()
app.use(express.json())

// Connexion MongoDB Atlas (Mongoose v6+)
mongoose.connect(
  "mongodb://localhost:27017/Cluster0"
)
.then(() => console.log("MongoDB Atlas connecté"))
.catch(err => console.log("Erreur connexion:", err))

// Schéma et modèle
const userSchema = new mongoose.Schema({
  nom: String,
  email: String,
  country: String,
  salaire: Number
})
const User = mongoose.model("User", userSchema)

// GET tous les utilisateurs
app.get("/users", async (req, res) => {
  const users = await User.find()
  res.status(200).json({ users })
})

// GET utilisateur par ID
app.get("/users/:id", async (req, res) => {
  try {
    const user = await User.findById(req.params.id)
    if (!user) return res.status(404).json({ message: "Utilisateur non trouvé !" })
    res.status(200).json({ user })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

// POST créer un nouvel utilisateur
app.post("/users", async (req, res) => {
  const { nom, email, country, salaire } = req.body
  if (!nom || !email || !country || salaire === null || salaire === undefined) {
    return res.status(400).json({ error: "nom, email, country et salaire sont requis" })
  }
  if (typeof salaire !== "number" || salaire < 0) {
    return res.status(400).json({ error: "salaire doit être un nombre positif" })
  }

  try {
    const newUser = new User({ nom, email, country, salaire })
    await newUser.save()
    res.status(201).json({ newUser })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

// DELETE utilisateur par ID
app.delete("/users/:id", async (req, res) => {
  try {
    const deletedUser = await User.findByIdAndDelete(req.params.id)
    if (!deletedUser) return res.status(404).json({ error: "Utilisateur non trouvé" })
    res.status(200).json({ message: "Utilisateur supprimé avec succès", deletedUser })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

// Lancer le serveur
const port = 3000
app.listen(port, () => console.log("Serveur connecté sur", port))
*/