// // 

// const InvestorContact = require("../models/InvestorContact.Model");

// // Create a new investor contact (form submission)
// const createInvestContact = async (req, res) => {
//   try {
//     const { fullname, email, city, message } = req.body;

//     // Validation
//     if (!fullname || !email || !city || !message) {
//       return res.status(400).json({ message: "Please fill in all fields" });
//     }

//     // Email format check
//     const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
//     if (!emailOk) {
//       return res.status(400).json({ message: "Please enter a valid email" });
//     }

//     // Same email se dobara contact na ho
//     const existingData = await InvestorContact.findOne({ email });
//     if (existingData) {
//       return res
//         .status(400)
//         .json({ message: "This InvestorContact already exists" });
//     }

//     const newContact = new InvestorContact({ fullname, email, city, message });
//     await newContact.save();

//     res.status(201).json({
//       message: "InvestorContact is successfully created",
//       contact: newContact,
//     });
//   } catch (error) {
//     console.error("Error:", error);
//     res.status(500).json({ message: "Internal server error" });
//   }
// };

// // Get all investor contacts
// const getallInvestorContact = async (req, res) => {
//   try {
//     const contacts = await InvestorContact.find().sort({ createdAt: -1 });

//     // Khali ho to bhi 200 aur [] bhejo (pehle 404 jata tha)
//     res.status(200).json(contacts);
//   } catch (error) {
//     console.error("Error:", error);
//     res.status(500).json({ message: "Internal server error" });
//   }
// };

// module.exports = {
//   createInvestContact,
//   getallInvestorContact,
// };




// // const InvestorContact = require("../models/InvestorContact.Models");
// const InvestorContact = require("../models/InvestorContact.Model");

// // Create a new investor contact (form submission)
// const createInvestorContact = async (req, res) => {
//   try {
//     const { fullname, email, city, message } = req.body;

//     // Validation
//     if (!fullname || !email || !city || !message) {
//       return res.status(400).json({ message: "Please fill in all fields" });
//     }

//     // Email format check
//     const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
//     if (!emailOk) {
//       return res.status(400).json({ message: "Please enter a valid email" });
//     }

//     // Same email se dobara contact na ho
//     const existingData = await InvestorContact.findOne({ email });
//     if (existingData) {
//       return res
//         .status(400)
//         .json({ message: "This InvestorContact already exists" });
//     }

//     const newContact = new InvestorContact({ fullname, email, city, message });
//     await newContact.save();

//     res.status(201).json({
//       message: "InvestorContact is successfully created",
//       contact: newContact,
//     });
//   } catch (error) {
//     console.error("Error:", error);
//     res.status(500).json({ message: "Internal server error" });
//   }
// };

// // Get all investor contacts
// const getallInvestorContact = async (req, res) => {
//   try {
//     const contacts = await InvestorContact.find().sort({ updatedAt: -1 });
//     res.status(200).json(contacts);
//   } catch (error) {
//     console.error("Error:", error);
//     res.status(500).json({ message: "Internal server error" });
//   }
// };

// module.exports = {
//   createInvestorContact,
//   getallInvestorContact,
// };


const InvestorContact = require("../models/InvestorContact.Model");

// Create a new investor contact (form submission)
const createInvestorContact = async (req, res) => {
  try {
    const { fullname, email, city, message, phone } = req.body;

    // Validation (message optional)
    if (!fullname || !email || !city) {
      return res.status(400).json({ message: "Please fill in all fields" });
    }

    // Email format check
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!emailOk) {
      return res.status(400).json({ message: "Please enter a valid email" });
    }

    // Same email se dobara contact na ho
    const existingData = await InvestorContact.findOne({ email });
    if (existingData) {
      return res
        .status(400)
        .json({ message: "This InvestorContact already exists" });
    }

    const newContact = new InvestorContact({
      fullname,
      email,
      city,
      message: message || "",
      phone,
    });
    await newContact.save();

    res.status(201).json({
      message: "InvestorContact is successfully created",
      contact: newContact,
    });
  } catch (error) {
    console.error("Error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

// Get all investor contacts
const getallInvestorContact = async (req, res) => {
  try {
    const contacts = await InvestorContact.find().sort({ updatedAt: -1 });
    res.status(200).json(contacts);
  } catch (error) {
    console.error("Error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

module.exports = {
  createInvestorContact,
  getallInvestorContact,
};