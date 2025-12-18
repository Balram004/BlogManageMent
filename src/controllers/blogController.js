const blogModel = require("../models/blogModel");
const { isValid, isValidName } = require("../utils/validator");
const mongoose = require("mongoose");

// Create Blog
const createBlog = async (req, res) => {
  try {
    let blogData = req.body;

    if (Object.keys(blogData).length === 0) {
      return res.status(400).json({ msg: "Bad Request ! No Data Provided." });
    }

    let { title, content, category, tags } = blogData;

    // Title Validation
    if (!isValid(title)) {
      return res.status(400).json({ msg: "Title is Required" });
    }

    if (!isValidName(title)) {
      return res.status(400).json({ msg: "Invalid Title" });
    }

    // Content Validation
    if (!isValid(content)) {
      return res.status(400).json({ msg: "Content is Required" });
    }

    // Category Validation
    if (!isValid(category)) {
      return res.status(400).json({ msg: "Category is Required" });
    }

    // Tags Validation
    if (tags) {
      if (Array.isArray(tags)) {
        blogData.tags = tags;
      } else {
        blogData.tags = tags.split(",");
        console.log(blogData);
      }
    }

    // Cover Image Upload
    if (req.file) {
      blogData.coverImage = req.file.filename;
    }

    // Author
    blogData.author = req.userId;

    let blogs = await blogModel.create(blogData);
    return res
      .status(201)
      .json({ msg: "Blog Created Successfully", BlogData: blogs });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ msg: "Internal Server Error" });
  }
};

// Get All Published Blog
const getAllBlogs = async (req, res) => {
  try {
    let { category, author } = req.query;

    let filter = { isPublished: true };

    if (category) filter.category = category;
    if (author) filter.author = author;

    let blogs = await blogModel.find(filter);

    if (blogs.length === 0) {
      return res.status(404).json({ msg: "No Blogs Found" });
    }

    return res.status(200).json({ blogs });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ msg: "Internal Server Error" });
  }
};

// Get Blog By Id
const getBlogById = async (req, res) => {
  try {
    let blogId = req.params.id;

    if (!mongoose.Types.ObjectId.isValid(blogId)) {
      return res.status(400).json({ msg: "Invalid Blog Id" });
    }

    let blog = await blogModel.findById(blogId);
    if (!blog) {
      return res.status(404).json({ msg: "Blog Not Found" });
    }

    return res.status(200).json({ blog });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ msg: "Internal Server Error" });
  }
};

// Update Blog
const updateBlog = async (req, res) => {
  try {
    let blogId = req.params.id;
    let blogData = req.body;

    if (!mongoose.Types.ObjectId.isValid(blogId)) {
      return res.status(400).json({ msg: "Invalid Blog Id" });
    }

    if (Object.keys(blogData).length === 0) {
      return res.status(400).json({ msg: "Bad Request ! No Data Provided." });
    }

    let { title, content, category, tags } = blogData;

    if (title !== undefined) {
      if (!isValid(title)) {
        return res.status(400).json({ msg: "Title is Required" });
      }

      if (!isValidName(title)) {
        return res.status(400).json({ msg: "Invalid Title" });
      }
    }

    if (content !== undefined) {
      if (!isValid(content)) {
        return res.status(400).json({ msg: "Content is Required" });
      }
    }

    if (category !== undefined) {
      if (!isValid(category)) {
        return res.status(400).json({ msg: "Category is Required" });
      }
    }

    if (tags && !Array.isArray(tags)) {
      return res.status(400).json({ msg: "Tags Must be an array" });
    }

    // Updated Cover Image Upload
    if (req.file) {
      blogData.coverImage = "../uploads/" + req.file.fileName;
    }

    let updated = await blogModel.findByIdAndUpdate(blogId, blogData, {
      new: true,
    });

    if (!updated) {
      return res.status(404).json({ msg: "Blog Not Found" });
    }

    return res
      .status(200)
      .json({ msg: "Blog Updated Successfully", updatedBlog: updated });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ msg: "Internal Server Error" });
  }
};

// Delete Blog
const deleteBlog = async (req, res) => {
  try {
    let blogId = req.params.id;
    if (!mongoose.Types.ObjectId.isValid(blogId)) {
      return res.status(400).json({ msg: "Invalid Blog Id" });
    }

    let deleted = await blogModel.findByIdAndDelete(blogId);
    if (!deleted) {
      return res.status(404).json({ msg: "Blog Not Found" });
    }
    return res.status(200).json({ msg: "Blog Deleted Successfully" });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ msg: "Internal Server Error" });
  }
};

// Publish Blog
const publishBlog = async (req, res) => {
  try {
    let blogId = req.params.id;
    if (!mongoose.Types.ObjectId.isValid(blogId)) {
      return res.status(400).json({ msg: "Invalid Blog Id" });
    }

    let blog = await blogModel.findById(blogId);
    if (!blog) {
      return res.status(404).json({ msg: "Blog Not Found" });
    }

    if (blog.isPublished === true) {
      return res.status(400).json({ msg: "Blog Already Published" });
    }

    blog.isPublished = true;
    await blog.save();

    return res
      .status(200)
      .json({ msg: "Blog Published Successfully", publishedBlog: blog });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ msg: "Internal Server Error" });
  }
};

// Get My Blogs
const getMyBlogs = async (req, res) => {
  try {
    let userId = req.userId;

    let blogs = await blogModel.find({ author: userId });
    if (blogs.length === 0) {
      return res.status(404).json({ msg: "No Blogs Found For this User" });
    }

    return res.status(200).json({ blogs });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ msg: "Internal Server Error" });
  }
};

module.exports = {
  createBlog,
  getAllBlogs,
  getBlogById,
  updateBlog,
  deleteBlog,
  publishBlog,
  getMyBlogs,
};
