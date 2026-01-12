import { generateTokenAndSaveInCookie } from "../jwt/token.js";
import { User } from "../model/user.model.js";
import bcrypt from "bcrypt";

const register = async (req, res) => {
  try {
    const { username, email, password } = req.body;

    if (!email | !password) {
      return res
        .status(401)
        .json({ message: "Username, Password and Email are required" });
    }
    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = new User({ username, email, password: hashedPassword });
    await newUser.save();
    if (newUser) {
      const token = generateTokenAndSaveInCookie(res, newUser._id);
      console.log(token);

      return res
        .status(201)
        .json({ message: "User created Successfully", token });
    }
  } catch (error) {
    console.log(error);
  }
};
const login = async (req, res) => {
  // get user data
  // check if user exist in db
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(401).json({ message: "All fields are required" });
    }

    const user = await User.findOne({
      email,
    }).select("+password"); //! to include password field which is excluded in model by default
    if (!user || !(await bcrypt.compare(password, user.password))) {
      return res.status(401).json({ message: "Invalid Credentials" });
    }
    const token = generateTokenAndSaveInCookie(res, user._id);
    return res
      .status(201)
      .json({ message: "User logged IN Successfully", token });
  } catch (error) {
    res.status(500).json({ message: "Error Logging user" });
  }
};
const logout = (req, res) => {
  try {
    res.clearCookie("jwt", {
      path: "/",
    });
    res.status(200).json({ message: "User logged Out successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error Logout user" });
  }
};

export { register, logout, login };
