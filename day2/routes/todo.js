const express = require("express");
const router =  express.Router();

const {viewPost} = require("../controllers/create.js");
const {createPost} =require("../controllers/create.js");
router.post("/createPost",createPost);
router.get("/view",viewPost);
module.exports = router;
