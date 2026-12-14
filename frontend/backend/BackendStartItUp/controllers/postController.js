const Post = require("../models/Post");

// Créer un post
exports.createPost = async (req, res) => {
  try {
    const { title, description, createdBy } = req.body;

    // Vérifier que l'utilisateur est authentifié (par exemple avec un middleware d'authentification)
    if (!createdBy) {
      return res.status(400).json({ error: "User ID is required" });
    }

    const newPost = new Post({ title, description, createdBy });
    await newPost.save();

    res.status(201).json(newPost);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Récupérer tous les posts
exports.getPosts = async (req, res) => {
  try {
    const posts = await Post.find().populate("createdBy", "username").populate("applicants", "username");
    res.status(200).json(posts);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Appliquer à un post
exports.applyPost = async (req, res) => {
  try {
    const { postId, userId } = req.body;  // postId et userId doivent être envoyés dans le corps de la requête

    const post = await Post.findById(postId);

    if (!post) return res.status(404).json({ message: "Post not found" });

    // Ajouter l'utilisateur à la liste des candidats si ce n'est pas déjà fait
    if (!post.applicants.includes(userId)) {
      post.applicants.push(userId);
      await post.save();
    }

    res.status(200).json({ message: "Application submitted successfully" });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};
