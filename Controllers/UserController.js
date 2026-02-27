const bcrypt = require('bcrypt');
const User = require('../Models/UserModel'); // <- apna model ka path sahi kar lena
const JWT = require('jsonwebtoken')
// REGISTER CONTROLLER
// const registerController = async (req, res) => {
//   try {
//     const {
//       role,
//       fullName,
//       phone,
//       cnic,
//       dob,
//       city,
//       area,
//       jobCategory,
//       experience,
//       companyName,
//       workType,
//       password,
//       confirmPassword
//     } = req.body;

//     // 1️⃣ Check Required Fields
//     if (!role || !fullName || !phone || !password || !confirmPassword || !city || !area) {
//       return res.status(400).json({ message: "Please fill all required fields" });
//     }

//     // 2️⃣ Password Match
//     if (password !== confirmPassword) {
//       return res.status(400).json({ message: "Passwords do not match" });
//     }

//     // 3️⃣ Phone & CNIC Unique Check
//     const existingPhone = await User.findOne({ phone });
//     if (existingPhone) {
//       return res.status(400).json({ message: "Phone number already registered" });
//     }

//     if (role === 'worker') {
//       if (!cnic || !dob || !jobCategory || experience === undefined) {
//         return res.status(400).json({ message: "Please fill all worker fields" });
//       }
//       const existingCnic = await User.findOne({ cnic });
//       if (existingCnic) {
//         return res.status(400).json({ message: "CNIC already registered" });
//       }
//     } else if (role === 'employer') {
//       if (!companyName || !workType) {
//         return res.status(400).json({ message: "Please fill all employer fields" });
//       }
//     }

//     // 4️⃣ Hash Password
//     const hashedPassword = await bcrypt.hash(password, 10);

//     // 5️⃣ Create User Object
//     const newUser = new User({
//       role,
//       fullName,
//       phone,
//       cnic: role === 'worker' ? cnic : undefined,
//       dob: role === 'worker' ? dob : undefined,
//       city,
//       area,
//       jobCategory: role === 'worker' ? jobCategory : undefined,
//       experience: role === 'worker' ? experience : undefined,
//       companyName: role === 'employer' ? companyName : undefined,
//       workType: role === 'employer' ? workType : undefined,
//       password: hashedPassword
//     });

//     // 6️⃣ Save User
//     await newUser.save();

//     res.status(201).json({ message: "User registered successfully!", userId: newUser._id });

//   } catch (error) {
//     console.error("Register Error:", error);
//     res.status(500).json({ message: "Internal server error" });
//   }
// };

const registerController = async (req, res) => {
  try {
    const {
      role,
      fullName,
      phone,
      cnic,
      dob,
      city,
      area,
      jobCategory,
      experience,
      companyName,
      workType,
      password,
      confirmPassword
    } = req.body;

    // 1️⃣ Check Required Fields
    if (!role || !fullName || !phone || !password || !confirmPassword || !city || !area) {
      return res.status(400).json({ message: "Please fill all required fields" });
    }

    // 2️⃣ Password Match
    if (password !== confirmPassword) {
      return res.status(400).json({ message: "Passwords do not match" });
    }

    // 3️⃣ Phone Unique Check
    const existingPhone = await User.findOne({ phone });
    if (existingPhone) {
      return res.status(400).json({ message: "Phone number already registered" });
    }

    // 4️⃣ Role-Based Checks
    if (role === 'worker') {
      if (!cnic || !dob || !jobCategory || experience === undefined) {
        return res.status(400).json({ message: "Please fill all worker fields" });
      }

      const existingCnic = await User.findOne({ cnic });
      if (existingCnic) {
        return res.status(400).json({ message: "CNIC already registered" });
      }

    } else if (role === 'employer') {
      if (!companyName || !workType) {
        return res.status(400).json({ message: "Please fill all employer fields" });
      }

      const existingCnic = await User.findOne({ cnic });
      if (existingCnic) {
        return res.status(400).json({ message: "CNIC already registered" });
      }

      const existingCompany = await User.findOne({ companyName });
      if (existingCompany) {
        return res.status(400).json({ message: "Company name already registered" });
      }
    }

    // 5️⃣ Hash Password
    const hashedPassword = await bcrypt.hash(password, 10);

    // 6️⃣ Create User Object
    const newUser = new User({
      role,
      fullName,
      phone,
      cnic,
      dob: role === 'worker' ? dob : undefined,
      city,
      area,
      jobCategory: role === 'worker' ? jobCategory : undefined,
      experience: role === 'worker' ? experience : undefined,
      companyName: role === 'employer' ? companyName : undefined,
      workType: role === 'employer' ? workType : undefined,
      password: hashedPassword
    });

    // 7️⃣ Save User
    await newUser.save();

    res.status(201).json({ message: "User registered successfully!", userId: newUser._id });

  } catch (error) {
    console.error("Register Error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

// 🔐 LOGIN CONTROLLER
const loginController = async (req, res) => {
    try {
      const { phone, password, role } = req.body;
  
      // 🔸 1. Validate input
      if (!phone || !password || !role) {
        return res.status(400).json({ message: "Phone, password, and role are required" });
      }
  
      // 🔸 2. Check if user exists with this phone AND role
      const user = await User.findOne({ phone, role });
      if (!user) {
        return res.status(404).json({ message: "User not found with this phone number and role" });
      }
  
      // 🔸 3. Match password
      const isMatch = await bcrypt.compare(password, user.password);
      if (!isMatch) {
        return res.status(401).json({ message: "Invalid password" });
      }
      
      // 🔸 4. Generate JWT token
    const token = JWT.sign(
        { userId: user._id, role: user.role }, // payload
        process.env.JWT_SECRET,
        { expiresIn: '10d' } // optional: token expiry
      );
      
      
      // 👇 Console me check karne ke liye
    console.log("✅ User ID saved inside token:", user._id.toString());

      // 🔸 4. Success - return minimal user info
      res.status(200).json({
        message: "Login successful",
        token,
        user: {
          id: user._id,
          role: user.role,
          fullName: user.fullName,
          phone: user.phone,
        }
      });

  
    } catch (error) {
      console.error("Login Error:", error);
      res.status(500).json({ message: "Internal server error" });
    }
  };


module.exports = { registerController, loginController };
