const express = require ("express");

const router  = express.Router();

const {createTodo} = require("../controllers/createTodo.js");
const {getAllTodos} = require("../controllers/getAllTodo");
router.get("/getTodo",getAllTodos);

router.post("/createtodo",createTodo); 
module.exports = router;