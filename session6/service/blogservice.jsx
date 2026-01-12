const blogsmodel = require("../models/blogsmodel.jsx");

class BlogService {
  constructor() {
    this.blogs = [];
    this.nextId = 1;
  }

  // static async getAllBlogs() {
  //   return this.blogs;
  // }

  // static async getBlogById(id) {
  //   return this.blogs.find((blog) => blog.id === id) || null;
  // }

  static async createBlog(title, content, author) {
    const blogobj = new blogsmodel({ title, content, author });
    try {
      const response = await blogobj.save();
      return response;
    } catch (error) {
      throw error;
    }
  }

  //   static async updateBlog(id, { title, content, author }) {
  //     const blog = this.getBlogById(id);
  //     if (!blog) return null;
  //     if (title !== undefined) blog.title = title;
  //     if (content !== undefined) blog.content = content;
  //     if (author !== undefined) blog.author = author;
  //     blog.updatedAt = new Date();
  //     return blog;
  //   }

  //   static async deleteBlog(id) {
  //     const index = this.blogs.findIndex((blog) => blog.id === id);
  //     if (index === -1) return false;
  //     this.blogs.splice(index, 1);
  //     return true;
  //   }
}

module.exports = BlogService;
