
const Service = require("../models/Services.Model");

const createServices = async (req, res) => {
  try {
    const {servicename,description ,image} = req.body;


    //check for the duplicated
     const existingServices= await Service.findOne({ servicename });


      if(existingServices){
        return res.status(400).json({
          message: "Service already exists",
        });
      }
    // validation process
    
    
    
    
    
    if (!servicename || !description) {
      return res.status(400).json({
        message: "All fields are required",
      });
    }

    const newService = new Service({
      servicename,
      description,
      image
    });
    await newService.save();
    res
      .status(201)
      .json({ message: "Service created successfully", service: newService });
  } catch (error) {
    console.error("Error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

//ge all gallery
const getAllServices = async (req, res) => {
  try {
    const Services = await Service.find();

    res.status(200).json(Services);
  } catch (error) {
    console.error("Error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};


const deleteServices = async (req, res) => {
  try {
    const { id } = req.params;
 

    // Validate if ID is a valid MongoDB ObjectId
    if (!id.match(/^[0-9a-fA-F]{24}$/)) {
      return res.status(400).json({ message: "Invalid blog ID format" });
    }

    // Check if the blog exists before deletion
    const existingBlog = await Service.findById(id);
    if (!existingBlog) {
      return res.status(404).json({ message: "Blog not found" });
    }

    // Delete the blog
    const deletedServices = await Service.findByIdAndDelete(id);

    res.status(200).json({
      message: "Service successfully deleted",
      deletedServices ,
    });
  } catch (error) {
    console.error("Error:", error);
    res.status(500).json({
      message: "Internal server error",
    });
  }
};

module.exports = {
    createServices,
    getAllServices,
    deleteServices

};





// const Service = require("../models/Services.Model");

// // POST: nayi service banao
// const createServices = async (req, res) => {
//   try {
//     const { servicename, description, image, features, startingPrice, priceUnit } = req.body;

//     if (!servicename || !description || !startingPrice) {
//       return res.status(400).json({ message: "All fields are required" });
//     }

//     const existingServices = await Service.findOne({ servicename });
//     if (existingServices) {
//       return res.status(400).json({ message: "Service already exists" });
//     }

//     const newService = new Service({
//       servicename,
//       description,
//       image,
//       features,
//       startingPrice,
//       priceUnit,
//     });
//     await newService.save();

//     res.status(201).json({ message: "Service created successfully", service: newService });
//   } catch (error) {
//     console.error("Error:", error);
//     res.status(500).json({ message: "Internal server error" });
//   }
// };

// // GET: saari services (cards ke liye)
// const getAllServices = async (req, res) => {
//   try {
//     const services = await Service.find();
//     res.status(200).json(services);
//   } catch (error) {
//     console.error("Error:", error);
//     res.status(500).json({ message: "Internal server error" });
//   }
// };

// // GET: ek service (Know More page ke liye)
// const getServiceById = async (req, res) => {
//   try {
//     const { id } = req.params;

//     if (!id.match(/^[0-9a-fA-F]{24}$/)) {
//       return res.status(400).json({ message: "Invalid service ID format" });
//     }

//     const service = await Service.findById(id);
//     if (!service) {
//       return res.status(404).json({ message: "Service not found" });
//     }

//     res.status(200).json(service);
//   } catch (error) {
//     console.error("Error:", error);
//     res.status(500).json({ message: "Internal server error" });
//   }
// };

// // DELETE: service hatao
// const deleteServices = async (req, res) => {
//   try {
//     const { id } = req.params;

//     if (!id.match(/^[0-9a-fA-F]{24}$/)) {
//       return res.status(400).json({ message: "Invalid service ID format" });
//     }

//     const existingService = await Service.findById(id);
//     if (!existingService) {
//       return res.status(404).json({ message: "Service not found" });
//     }

//     const deletedServices = await Service.findByIdAndDelete(id);

//     res.status(200).json({
//       message: "Service successfully deleted",
//       deletedServices,
//     });
//   } catch (error) {
//     console.error("Error:", error);
//     res.status(500).json({ message: "Internal server error" });
//   }
// };

// module.exports = {
//   createServices,
//   getAllServices,
//   getServiceById,
//   deleteServices,
// };