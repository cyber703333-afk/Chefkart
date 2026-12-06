// const mongoose = require('mongoose');

// const ChefSchema = new mongoose.Schema({
//     name: { type: String, required: true },
//     Address: { type: String, required: true },
//     profilepic: { type: String },
//     default_cook_image: { type: String },
//     city: { type: String, required: true },
//     state: { type: String, required: true },
//     area: { type: String, required: true },
//     country: { type: String, required: true },
//     pincode: { type: String, required: true },
//     email: { type: String, required: true },
//     phone: { type: String, required: true },
//     experience: { type: String, required: true },
//     verified: { type: Boolean, default: false },
//     starRating: { type: Number, default: 0 },
//     totalRatings: { type: Number, default: 0 },
//     language: [{ type: String }], // e.g., ["Hin"]
//     veg: { type: Boolean, default: false },
//     nonVeg: { type: Boolean, default: false },
//     aboutCook: { type: String },
//     cuisineRatings: [{
//         cuisine: { type: String },
//         rating: { type: Number }
//     }],
//     availableLocations: [{ type: String }], // e.g., ["Emerald Hills(Coral), Sector 65, Gurgaon"]
//     availability: [{
//         start: { type: String }, // "05:00 AM"
//         end: { type: String }    // "12:30 PM"
//     }],
//     housesServed: { type: Number, default: 0 },
//     updatedAt: { type: Date, default: Date.now }
// });

// // Middleware to update the updatedAt field before saving
// ChefSchema.pre('save', function(next) {
//     this.updatedAt = Date.now();
//     next();
// });

// module.exports = mongoose.model('Chef', ChefSchema);





const mongoose = require('mongoose');

const ChefSchema = new mongoose.Schema({
    name: { type: String, required: true },
    Address: { type: String, required: true },
    profilepic: { type: String },
    default_cook_image: { type: String },
    city: { type: String, required: true },
    state: { type: String, required: true },
    area: { type: String, required: true },
    country: { type: String, required: true },
    pincode: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String, required: true },
    experience: { type: String, required: true },
    verified: { type: Boolean, default: false },
    starRating: { type: Number, default: 0 },
    totalRatings: { type: Number, default: 0 },
    language: [{ type: String }], // e.g., ["Hin"]
    veg: { type: Boolean, default: false },
    nonVeg: { type: Boolean, default: false },
    aboutCook: { type: String },

    // Form object bhejta hai: { Indian: 4, Continental: 3 }
    // Mixed rakha hai taaki purana array data bhi na tute aur naya object bhi save ho
    cuisineRatings: { type: mongoose.Schema.Types.Mixed, default: {} },

    availableLocations: [{ type: String }], // e.g., ["Emerald Hills(Coral), Sector 65, Gurgaon"]

    // Form day + time bhejta hai; purane start/end bhi rakhe hain
    availability: [{
        day: { type: String },
        time: { type: String },
        start: { type: String }, // "05:00 AM"
        end: { type: String }    // "12:30 PM"
    }],

    housesServed: { type: Number, default: 0 },

    // Cooks Near Me card ke liye (form ye fields bhejta hai)
    gender: { type: String },
    foodType: { type: String },
    isMasterChef: { type: Boolean, default: false },
    cuisines: [{ type: String }],

    updatedAt: { type: Date, default: Date.now }
});

// Mongoose 9 me pre hooks ko `next` nahi milta, isliye parameter aur next() hata diya
ChefSchema.pre('save', function () {
    this.updatedAt = Date.now();
});

module.exports = mongoose.model('Chef', ChefSchema);
