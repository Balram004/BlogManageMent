const express = require("express");
const router = express.Router();

const {
  signUpUser,
  getAllUser,
  getUser,
  loginUser,
  updateUser,
  deleteUser,
} = require("../controllers/userController");

const {
  createBlog,
  getAllBlogs,
  getBlogById,
  updateBlog,
  deleteBlog,
  publishBlog,
  getMyBlogs,
} = require("../controllers/blogController");

const auth = require("../middleware/authMiddleware");
const authorise = require("../middleware/authoriseMiddleware");
const authoriseBlog = require("../middleware/authoriseBlog");

const upload = require("../middleware/multer");

// For User
router.post("/signup", signUpUser);
router.post("/login", loginUser);
router.get("/getAllUsers", auth, getAllUser);
router.get("/user/:id", auth, getUser);
router.put("/user/:id", auth, authorise, updateUser);
router.delete("/user/:id", auth, authorise, deleteUser);

// For Blog
router.post("/create-blog", auth, upload.single("coverImage"), createBlog);
router.get("/getAllBlogs", getAllBlogs);
router.get("/blogs/:id", getBlogById);
router.put(
  "/blogs/:id",
  auth,
  authoriseBlog,
  upload.single("coverImage"),
  updateBlog
);
router.delete("/blogs/:id", auth, authoriseBlog, deleteBlog);
router.patch("/blogs/:id/publish", auth, authoriseBlog, publishBlog);
router.get("/getMyBlog", auth, getMyBlogs);

module.exports = router;
