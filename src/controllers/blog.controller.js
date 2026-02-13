const blogModel = require("../models/blog.model");

const createBlog = async (req, res) => {
  try {
    const { tag, title, description, author } = req.body;

    if (!tag || !title || !description || !author) {
      return res.status(400).json({
        success: false,
        message: "Please fill all required details",
      });
    }

    const blog = await blogModel.create({
      tag,
      title,
      description,
      author,
    });

    return res.status(201).json({
      success: true,
      message: "Blog Created Succesfully",
      blog,
    });
  } catch (err) {
    return res.status(500).json({
      success: false,
      message: "Failed to create Blog",
      error: err.message,
      method: createBlog.name,
    });
  }
};

const getAllBlog = async (req, res) => {
  try {
    const blog = await blogModel.find({});

    const blogCount = blog.length;

    return res.status(200).json({
      success: true,
      message: "All blog fetched successfully",
      blogCount,
      blog,
    });
  } catch (err) {
    return res.status(500).json({
      success: false,
      message: "Failed to create Blog",
      error: err.message,
      method: createBlog.name,
    });
  }
};

const getBlogByFilter = async (req, res) => {
  const { tag, author } = req.query;

  const filter = {};

  if (tag) filter.tag = tag;
  if (author) filter.author = author;

  const blogByFilter = await blogModel.find(filter);

  if (blogByFilter.length == 0) {
    return res.status(400).json({
      success: false,
      message: `No Blog Found With ${filter.author || filter.tag}`,
    });
  }

  return res.status(200).json({
    success: true,
    message: "Blog Fetched Successfully",
    blogByFilter,
  });
};

const getBlogById = async (req, res) => {
  try {
    const id = req.params.id;

    const blog = await blogModel.findOne({ _id: id });

    if (!blog) {
      return res.status(400).json({
        success: false,
        message: "Cant find the blog",
      });
    }
    return res.status(200).json({
      success: false,
      message: "Succesfully Fetched Blog",
      blog,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to get blog",
      error: error.message,
      method: getBlogById.name,
    });
  }
};

const updateBlogByID = async (req, res) => {
  try {
    const id = req.params.id;
    const { title, description, author } = req.body;

    const updatedBlog = await blogModel.findByIdAndUpdate(
      { _id: id },
      {
        title: title,
        description: description,
        author: author,
      },
      { new: true },
    );

    if (!updatedBlog) {
      return res.status(400).json({
        success: false,
        message: "Please enter correct id",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Succesfully update blog",
      updatedBlog,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to update blog",
      method: updateBlogByID.name,
      error: error.message,
    });
  }
};

const deleteBlogById = async (req, res) => {
  try {
    const id = req.params.id;
    const blog = await blogModel.findByIdAndDelete({ _id: id });

    if (!blog) {
      return res.status(400).json({
        success: false,
        message: "No blog found to delete",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Succefully Deleted",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to delete blog",
      error: error.message,
      method: deleteBlogById.name,
    });
  }
};

module.exports = {
  createBlog,
  getAllBlog,
  getBlogByFilter,
  updateBlogByID,
  getBlogById,
  deleteBlogById,
};