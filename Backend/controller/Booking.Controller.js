const Booking = require("../models/Booking.Model");

// create booking
const createBooking = async (req, res) => {
  try {
    // Ensure the user is authenticated
    if (!req.user || !req.user.userId) {
      return res.status(403).json({ message: "Unauthorized: Invalid token" });
    }

    const { chef, bookingDate, status, notes } = req.body;

    const newBooking = new Booking({
      user: req.user.userId, // authenticated user's ID
      chef,
      bookingDate,
      status,
      notes,
    });

    await newBooking.save();

    res.status(201).json({
      message: "Booking created successfully",
      booking: newBooking,
    });
  } catch (error) {
    console.error("❌ Booking Error:", error);
    res
      .status(500)
      .json({ message: "Internal server error", error: error.message });
  }
};

// get logged-in user's bookings
const getBookings = async (req, res) => {
  try {
    // 👇 sirf is user ki bookings (verifyToken route par lagana zaroori hai)
    const bookings = await Booking.find({ user: req.user.userId });

    res.status(200).json({
      message: "Booking fetched successfully",
      data: bookings,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
};

// get a single booking
const getBookingById = async (req, res) => {
  try {
    const { id } = req.params;
    const booking = await Booking.findById(id);

    // 👇 pehle `Booking` check ho raha tha (model), ab `booking` (result)
    if (!booking) {
      return res.status(404).json({ message: "Booking not found" });
    }

    res.status(200).json({
      message: "Booking fetched successfully",
      data: booking,
    });
  } catch (error) {
    console.error("Error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

// update booking
const updateBooking = async (req, res) => {
  try {
    const { id } = req.params;
    const { chef, bookingDate, status, notes } = req.body;

    const updatedBooking = await Booking.findByIdAndUpdate(
      id,
      { chef, bookingDate, status, notes },
      { new: true } // 👈 `tru` typo fix
    );

    if (!updatedBooking) {
      return res.status(404).json({ message: "Booking not found" });
    }

    res.status(200).json({
      message: "Booking updated successfully",
      data: updatedBooking,
    });
  } catch (error) {
    console.error("Error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

// delete ONE booking by id
const deleteBooking = async (req, res) => {
  try {
    const { id } = req.params;

    // 👇 pehle deleteMany() tha jo saari bookings uda deta tha
    const deleted = await Booking.findByIdAndDelete(id);
    if (!deleted) {
      return res.status(404).json({ message: "Booking not found" });
    }

    res.status(200).json({
      message: "Booking deleted successfully",
      data: deleted,
    });
  } catch (error) {
    console.error("Error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

module.exports = {
  createBooking,
  getBookings,
  getBookingById,
  updateBooking,
  deleteBooking,
};











// const Booking=require('../models/Booking.Model');


// // create bOoking 

// const createBooking = async (req, res) => {
//     try {
//         // Ensure the user is authenticated
//         if (!req.user || !req.user.userId) {
//             return res.status(403).json({ message: "Unauthorized: Invalid token" });
//         }

//         const { chef, bookingDate, status, notes } = req.body;

//         // Create a new booking
//         const newBooking = new Booking({
//             user: req.user.userId,  // Use authenticated user's ID
//             chef,
//             bookingDate,
//             status,
//             notes
//         });

//         await newBooking.save();

//         res.status(201).json({
//             message: "Booking created successfully",
//             booking: newBooking
//         });

//     } catch (error) {
//         console.error("❌ Booking Error:", error);
//         res.status(500).json({ message: "Internal server error", error: error.message });
//     }
// };


// const getBookings = async(req,res)=>{
//      try{
//         const Bookings=await Booking.find();

//         res.status(200).json({
//             message:"Booking fetched successfully",
//             data:Bookings
//         })
//      }
//      catch(error){
//          console.error(error);
//          res.status(500).json({message:"Internal server error"});
//      }
// }

// // we need a single booking
// const getBookingById=async(req,res)=>{
//      try{
        
//         const {id}=req.params;
//          const Bookings=await Booking.findById(id);
//          if(!Booking){
//             return res.status(404).json({message:"Booking not found"});
//          }

//          res.status(200).json({
//             message:"Booking fetched successfully",
//             data:Bookings
//          })
//      }
//      catch(error){
//         console.error("Error:",error);
//          res.status(500).json({message:"Internal server error"});
//      }
// }


// const updateBooking =async(req,res)=>{
//     try{
//          const {id}=req.params;
//          const{chef, bookingDate, status, notes } =req.body;

//          const updatedBooking=await Booking.findByIdAndUpdate(id,{
//             chef,bookingDate,status,notes
//          },
//         {new:tru});

//         res.status(200).json({
//             message:"Booking updated Successfully",
//             data:updatedBooking
//         })

//     }
//     catch(error){
//         console.error("Error:",error);
//         res.status(500).json({
//             message: "Internal server error",
//           });
//     }
// }



// const deleteBooking = async (req, res) => {
//     try {
//       const bookings=await Booking.deleteMany();
     
  
//       res.status(200).json({
//         message: "Booking  deleted successfully",
//       data: bookings
//       });
//     } catch (error) {
//       console.error("Error:", error);
//       res.status(500).json({ message: "Internal server error" });
//     }
//   };

// module.exports={createBooking,getBookings,getBookingById,updateBooking ,
//     deleteBooking  
// };



// const Booking = require('../models/Booking.Model');

// // create booking
// const createBooking = async (req, res) => {
//     try {
//         // Ensure the user is authenticated
//         if (!req.user || !req.user.userId) {
//             return res.status(403).json({ message: "Unauthorized: Invalid token" });
//         }

//         const { chef, bookingDate, status, notes } = req.body;

//         // Create a new booking
//         const newBooking = new Booking({
//             user: req.user.userId,  // Use authenticated user's ID
//             chef,
//             bookingDate,
//             status,
//             notes
//         });

//         await newBooking.save();

//         res.status(201).json({
//             message: "Booking created successfully",
//             booking: newBooking
//         });

//     } catch (error) {
//         console.error("❌ Booking Error:", error);
//         res.status(500).json({ message: "Internal server error", error: error.message });
//     }
// };

// const getBookings = async (req, res) => {
//     try {
//         const Bookings = await Booking.find();

//         res.status(200).json({
//             message: "Booking fetched successfully",
//             data: Bookings
//         });
//     } catch (error) {
//         console.error(error);
//         res.status(500).json({ message: "Internal server error" });
//     }
// };

// // we need a single booking
// const getBookingById = async (req, res) => {
//     try {
//         const { id } = req.params;
//         const booking = await Booking.findById(id);   // FIX: variable naam
//         if (!booking) {                               // FIX: model ki jagah result check
//             return res.status(404).json({ message: "Booking not found" });
//         }

//         res.status(200).json({
//             message: "Booking fetched successfully",
//             data: booking
//         });
//     } catch (error) {
//         console.error("Error:", error);
//         res.status(500).json({ message: "Internal server error" });
//     }
// };

// const updateBooking = async (req, res) => {
//     try {
//         const { id } = req.params;
//         const { chef, bookingDate, status, notes } = req.body;

//         const updatedBooking = await Booking.findByIdAndUpdate(
//             id,
//             { chef, bookingDate, status, notes },
//             { new: true }                             // FIX: tru -> true
//         );

//         if (!updatedBooking) {
//             return res.status(404).json({ message: "Booking not found" });
//         }

//         res.status(200).json({
//             message: "Booking updated Successfully",
//             data: updatedBooking
//         });
//     } catch (error) {
//         console.error("Error:", error);
//         res.status(500).json({ message: "Internal server error" });
//     }
// };

// const deleteBooking = async (req, res) => {
//     try {
//         const { id } = req.params;
//         const deleted = await Booking.findByIdAndDelete(id);   // FIX: deleteMany() ki jagah sirf ek delete

//         if (!deleted) {
//             return res.status(404).json({ message: "Booking not found" });
//         }

//         res.status(200).json({
//             message: "Booking deleted successfully",
//             data: deleted
//         });
//     } catch (error) {
//         console.error("Error:", error);
//         res.status(500).json({ message: "Internal server error" });
//     }
// };

// module.exports = { createBooking, getBookings, getBookingById, updateBooking, deleteBooking };