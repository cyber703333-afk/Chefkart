// const { createBooking, getBookings, getBookingById, updateBooking, deleteBooking } = require('../controller/Booking.Controller');
// const {verifyToken}=require('../middleware/AuthMiddleware')
// const router = require('express').Router();

// router.post('/createBook',verifyToken ,createBooking );
// router.get('/get',  getBookings );
// router.get('/get/:id', getBookingById);
// router.put('/update/:id',updateBooking) ;

// router.delete('/delete', deleteBooking)
// module.exports = router;



const {
  createBooking,
  getBookings,
  getBookingById,
  updateBooking,
  deleteBooking,
} = require("../controller/Booking.Controller");
const { verifyToken } = require("../middleware/AuthMiddleware");
const router = require("express").Router();

router.post("/createBook", verifyToken, createBooking);
router.get("/get", verifyToken, getBookings); // 👈 verifyToken add kiya (req.user.userId ke liye zaroori)
router.get("/get/:id", verifyToken, getBookingById);
router.put("/update/:id", verifyToken, updateBooking);
router.delete("/delete/:id", verifyToken, deleteBooking); // 👈 /:id add kiya

module.exports = router;
