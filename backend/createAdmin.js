// const mongoose = require('mongoose');
// const bcrypt = require('bcryptjs');
// require('dotenv').config();

// const User = require('./models/User'); // adjust path if needed

// async function createAdmin() {
//   await mongoose.connect('mongodb://localhost:27017/tastebook');

//   const username = 'admin';
//   const plainPassword = 'admin123';

//   const hashedPassword = await bcrypt.hash(plainPassword, 10);

//   const existingAdmin = await User.findOne({ username });
//   if (existingAdmin) {
//     console.log('Admin user already exists!');
//     process.exit(0);
//   }

//   const adminUser = new User({
//     username,
//     password: hashedPassword,
//     role: 'admin',
//   });

//   await adminUser.save();
//   console.log('Admin user created successfully');
//   mongoose.disconnect();
// }

// createAdmin().catch(err => {
//   console.error(err);
//   mongoose.disconnect();
// });
