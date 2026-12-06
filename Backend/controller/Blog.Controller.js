// const { cloudinary } = require("../config/cloudinary");
// const Blog = require("../models/Blog.Model");

// //create a new blog post with the provided data

// const createBlog = async (req, res) => {
//   try {
//     const { title, content, category, image } = req.body;
//     /// validation process
//     if (!title || !content || !category || !image) {
//       return res.status(400).json({ message: "Please fill in all fields" });
//     }
//     // check   if the blog is already exists
//     const existingData=await Blog.findOne({title})

//     if(existingData){
//       return res.status(400).json({message:"This blog already exists"})
//     }

    
//     const newBlog = new Blog({
//       title,
//       content,
//       category,
//       image,
//     });
//     await newBlog.save();

//     res.status(201).json({
//       message: "Blog is successfully created",
      
//     });
//   } catch (error) {
//     console.error("Error:", error);
//     res.status(500).json({
//       message: "Internal server error",
//     });
//   }
// };

// // get all blog posts
// // const getallBlogs = async (req, res) => {
// //   try {
// //     const blogs = await Blog.find();

// //     if (!blogs.length) {
// //       return res.status(404).json({ message: "No blog posts found" });
// //     }
    
// //     res.status(200).json(blogs); // Corrected from "blog" to "blogs"
// //   } catch (error) {
// //     console.error("Error:", error);
// //     res.status(500).json({
// //       message: "Internal server error",
// //     });
// //   }
// // };





// //getting a single blog
// const getBlogById = async (req, res) => {
//   try {
//     const { id } = req.params;

//     const blog = await Blog.findById(id); // Changed "blogs" to "blog"

//     if (!blog) {
//       return res.status(404).json({ message: "Blog not found" });
//     }
//     res.status(200).json(blog); // Now correctly returning "blog"
//   } catch (error) {
//     console.error("Error:", error);
//     res.status(500).json({
//       message: "Internal server error",
//     });
//   }
// };


// // update all blogs
// const updateBlog = async (req, res) => {
//   try {
//     const { id } = req.params;
//     const { title, content, category, image } = req.body;
//     let imageUrl = "";
//     //image uploading process
//     if (image) {
//       const result = await cloudinary.uploader.upload(image, {
//         folder: "blogs",
//       });
//       imageUrl = result.secure_url;
//     }
//     const updateBlogs = await Blog.findByIdAndUpdate(
//       id,
//       {
//         title,
//         content,
//         category,
//         image: imageUrl,
//       },
//       { new: true }
//     );

//     if (!updateBlogs) {
//       return res.status(404).json({ message: "Blog not found" });
//     }

//     res.status(200).json({
//       message: "Blog  is successfully updated successfully",
//       updateBlogs,
//     });
//   } catch (error) {
//     console.error("Error:", error);
//     res.status(500).json({
//       message: "Internal server error",
//     });
//   }
// };

// // delete a blog post by id

// const deleteBlog = async (req, res) => {
//   try {
//     const { id } = req.params;
 

//     // Validate if ID is a valid MongoDB ObjectId
//     if (!id.match(/^[0-9a-fA-F]{24}$/)) {
//       return res.status(400).json({ message: "Invalid blog ID format" });
//     }

//     // Check if the blog exists before deletion
//     const existingBlog = await Blog.findById(id);
//     if (!existingBlog) {
//       return res.status(404).json({ message: "Blog not found" });
//     }

//     // Delete the blog
//     const deletedBlog = await Blog.findByIdAndDelete(id);

//     res.status(200).json({
//       message: "Blog successfully deleted",
//       deletedBlog,
//     });
//   } catch (error) {
//     console.error("Error:", error);
//     res.status(500).json({
//       message: "Internal server error",
//     });
//   }
// };



// module.exports={
//     createBlog,
//     getallBlogs,
//     getBlogById,
//     updateBlog,
//     deleteBlog
// };



const { cloudinary } = require("../config/cloudinary");
const mongoose = require("mongoose");
const Blog = require("../models/Blog.Model");

// Create a new blog post
const createBlog = async (req, res) => {
  try {
    const { title, content, category, image } = req.body;

    // Validation
    if (!title || !content || !category || !image) {
      return res.status(400).json({ message: "Please fill in all fields" });
    }

    // Check if the blog already exists
    const existingData = await Blog.findOne({ title });
    if (existingData) {
      return res.status(400).json({ message: "This blog already exists" });
    }

    const newBlog = new Blog({ title, content, category, image });
    await newBlog.save();

    res.status(201).json({
      message: "Blog is successfully created",
      blog: newBlog,
    });
  } catch (error) {
    console.error("Error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

// Get all blog posts
const getallBlogs = async (req, res) => {
  try {
    const blogs = await Blog.find().sort({ updatedAt: -1 });

    // Khali ho to bhi 200 aur [] bhejo (pehle 404 jata tha)
    res.status(200).json(blogs);
  } catch (error) {
    console.error("Error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

// Get a single blog
const getBlogById = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "Invalid blog ID format" });
    }

    const blog = await Blog.findById(id);
    if (!blog) {
      return res.status(404).json({ message: "Blog not found" });
    }

    res.status(200).json(blog);
  } catch (error) {
    console.error("Error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

// Update a blog
const updateBlog = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, content, category, image } = req.body;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "Invalid blog ID format" });
    }

    // Sirf wahi fields update karo jo bheji gayi hain
    const updateData = {};
    if (title) updateData.title = title;
    if (content) updateData.content = content;
    if (category) updateData.category = category;

    // Image optional hai. Naya image aaye tabhi change hoga, warna purani rahegi.
    if (image) {
      if (image.startsWith("http") || image.startsWith("/")) {
        // Pehle se link hai (Cloudinary URL ya local path), seedha save karo
        updateData.image = image;
      } else {
        // Base64 / file data hai, Cloudinary par upload karo
        const result = await cloudinary.uploader.upload(image, {
          folder: "blogs",
        });
        updateData.image = result.secure_url;
      }
    }

    const updatedBlog = await Blog.findByIdAndUpdate(id, updateData, {
      new: true,
    });

    if (!updatedBlog) {
      return res.status(404).json({ message: "Blog not found" });
    }

    res.status(200).json({
      message: "Blog is successfully updated",
      updateBlogs: updatedBlog,
    });
  } catch (error) {
    console.error("Error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

// Delete a blog post by id
const deleteBlog = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "Invalid blog ID format" });
    }

    const deletedBlog = await Blog.findByIdAndDelete(id);
    if (!deletedBlog) {
      return res.status(404).json({ message: "Blog not found" });
    }

    res.status(200).json({
      message: "Blog successfully deleted",
      deletedBlog,
    });
  } catch (error) {
    console.error("Error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

module.exports = {
  createBlog,
  getallBlogs,
  getBlogById,
  updateBlog,
  deleteBlog,
};