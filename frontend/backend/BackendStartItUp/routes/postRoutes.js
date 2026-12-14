const express = require("express");
const { createPost, getPosts, applyPost } = require("../controllers/postController");

const router = express.Router();

router.post("/", createPost);

router.get("/", getPosts);

router.post("/apply", applyPost);

module.exports = router;
