const mongoose = require("mongoose");
const blogModel = require("../models/blogModel");

const authoriseBlog = async (req, res, next) => {
  try {
    let blogId = req.params.id;
    if (!mongoose.Types.ObjectId.isValid(blogId)) {
      return res.status(400).json({ msg: "Invalid Blog Id" });
    }

    let blog = await blogModel.findById(blogId);
    if (!blog) {
      return res.status(404).json({ msg: "Blog Not Found" });
    }

    if (blog.author.toString() !== req.userId) {
      return res
        .status(403)
        .json({ msg: "Forbidden Request ! Not Authorised" });
    }

    next();
  } catch (error) {
    console.log(error);
    return res.status(500).json({ msg: "Internal Server Error" });
  }
};

module.exports = authoriseBlog;
