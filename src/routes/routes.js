const express = require("express")

const router = express.Router()

const{signUpUser, getUser, loginUser, getAllUser, updateUser, deleteUser} = require("../controllers/userController")

const {
  createBlog,
  getBlogs,
  updateBlog,
  deleteBlogByPath,
  deleteBlogByQuery,
} = require("../controllers/blogController");

const auth = require("../middleware/authMiddleware")
const authorise = require("../middleware/authoriseMiddleware");

// User Routes
router.post("/signup", signUpUser)
router.get("/getUser/:id", auth , getUser)
router.post("/login", loginUser)
router.get("/getAllUser", auth, getAllUser)
router.put("/updateUser/:id", auth, authorise, updateUser)
router.delete("/deleteUser/:id", auth,authorise,  deleteUser)

// Blog Routes
router.post("/create-blogs", auth, createBlog);
router.get("/blogs", auth, getBlogs);
router.put("/blogs/:blogId", auth, updateBlog);
router.delete("/blogs/:blogId", auth, deleteBlogByPath);
router.delete("/blogs", auth, deleteBlogByQuery);

module.exports = router;