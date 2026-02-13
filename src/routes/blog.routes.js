const express = require("express");
const {
  createBlog,
  getAllBlog,
  getBlogByFilter,
  updateBlogByID,
  getBlogById,
  deleteBlogById,
} = require("../controllers/blog.controller");
const router = express.Router();

router.post("/create", createBlog);
router.get("/", getAllBlog);
router.get("/filter", getBlogByFilter);
router.post("/:id", updateBlogByID);
router.get("/:id", getBlogById);
router.delete("/:id", deleteBlogById);

module.exports = router;
