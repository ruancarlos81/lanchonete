import mongoose from "mongoose"

mongoose.connect("mogodb+srv://ruan:PosTech1401@lanchonete.oen1zg8.mongodb.net/?");

let db = mongoose.connection;

export default db;