const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken')
const User = require('../models/User')
const Doctor = require('../models/Doctor')
const Patient = require('../models/Patient')
const Staff = require('../models/Staff')

// register
const registerUser = async (req, res) => {
    const { name, email, password, confirmPassword } = req.body;
    try {
        const checkUser = await User.findOne({ email });
        if (checkUser) {
            return res.json({
                success: false,
                message: 'User already exist with the same email! Please use another email'
            })
        }
        const checkConfirmPassword = password === confirmPassword;
        if (!checkConfirmPassword) {
            return res.json({
                success: false,
                message: "Your Password and Confirmation Password don't match!"
            })
        }

        const hashPassword = await bcrypt.hash(password, 12);
        const newUser = new User({
            name,
            email,
            password: hashPassword
        });

        await newUser.save();
        res.status(200).json({
            success: true,
            message: 'Registration successful'
        })
    } catch (err) {
        console.error(err)
        res.status(500).json({
            success: false,
            message: "Failed to register user",
            error: err
        })
    }
}

const validationEmailUser = async (req, res) => {
    const { email } = req.params;
    try {
        const checked = await User.findOne({ email });

        if (checked) {
            return res.json({
                success: false,
                message: "Email must be unique, the current email has been used by another user",
            });
        }

        return res.json({
            success: true,
            message: "Email is unique",
        });
    } catch (error) {
        console.error("Error checking email:", error);
        return res.status(500).json({
            success: false,
            message: "Server error while checking email",
        });
    }
}

const loginUser = async (req, res) => {
    const { email, password, rememberMe } = req.body;

    try {
        const checkUser = await User.findOne({ email });
        if (!checkUser)
            return res.json({
                success: false,
                message: "User doesn't exists! Please register first"
            })
        const checkPasswordMatch = await bcrypt.compare(
            password,
            checkUser.password
        )
        if (!checkPasswordMatch)
            return res.json({
                success: false,
                message: "Incorrect password! Please try again"
            })

        const userRoleId = checkUser?.userRoleId
        let user;
        switch (checkUser.role) {
            case "patient":
                user = await Patient.findOne({ _id: userRoleId });
                break;
            case "doctor":
                user = await Doctor.findOne({ _id: userRoleId });
                break;
            case "receptionist":
                user = await Staff.findOne({ _id: userRoleId });
                break;
            case "pharmacist":
                user = await Staff.findOne({ _id: userRoleId });
                break;
            case "admin":
                user = await Staff.findOne({ _id: userRoleId });
                break;
            default:
                res.json({
                    success: false,
                    message: "Incorrect role! Please try again!"
                })
        }
        const token = jwt.sign(
            {
                id: checkUser.id,
                name: checkUser.name,
                email: checkUser.email,
                role: checkUser.role,
                userRoleId: userRoleId,
                photo: checkUser.photo
            },
            process.env.CLIENT_SECRET_KEY,
            {
                expiresIn: !!rememberMe ? "30d" : "60m"
            }
        );

        res.cookie("token", token, { httpOnly: true, secure: false }).json({
            success: true,
            message: "Logged in successfully",
            user: {
                id: checkUser.id,
                name: checkUser.name,
                email: checkUser.email,
                role: checkUser.role,
                userRoleId: userRoleId,
                photo: checkUser.photo
            },
            token: token,
        })
    } catch (err) {
        console.error(err)
        res.status(500).json({
            success: false,
            message: "Some error occured"
        })
    }
}

const authMiddleware = async (req, res, next) => {
    const token = req.cookies.token;
    if (!token)
        return res.status(401).json({
            success: false,
            message: "Unauthorised user! token is not found"
        });

    try {
        const decoded = jwt.verify(token, process.env.CLIENT_SECRET_KEY);
        req.user = decoded;
        next(); // ✅ now Express knows to continue
    } catch (err) {
        res.status(401).json({
            success: false,
            message: "Unauthorised user! Not authorized token detected"
        });
    }
};

function validJwt(token, secret) {
    try {
        const decoded = jwt.verify(token, secret);
        return decoded; // You can also return decoded if you want the payload
    } catch (err) {
        console.error('JWT verification failed:', err.message);
        return false;
    }
}

const refreshServerToken = async (req, res) => {
    // console.log(req.headers);
    try {
        const clientTokenRaw = req.headers.authorization?.split(' ')[1];
        const serverTokenRaw = req.cookies.token;
        const clientToken = validJwt(clientTokenRaw, process.env.CLIENT_SECRET_KEY);
        const serverToken = validJwt(serverTokenRaw, process.env.CLIENT_SECRET_KEY);
        // if the client token expiration is less than 15 minutes add 60 minutes after last expiration
        if (!clientToken && serverToken) {
            const { id, name, email, role } = serverToken;
            const newAccessToken = jwt.sign({ id, name, email, role }, process.env.CLIENT_SECRET_KEY, {
                expiresIn: '15m'
            });
            res.json({ clientToken: newAccessToken });
        } else if (clientToken && clientToken.exp - Math.floor(Date.now() / 1000) < 15 * 60) {
            const { id, name, email, role } = serverToken;
            const newAccessToken = jwt.sign({ id, name, email, role },
                process.env.CLIENT_SECRET_KEY, {
                expiresIn: "15m"
            });
            res.json({ clientToken: newAccessToken });
        }
    } catch (error) {
        console.error('JWT verification failed:', err.message);
        return res.status(401).json({
            success: false,
            message: "Invalid token"
        });
    }
}

const logoutUser = async (req, res) => {
    res.clearCookie("token", { httpOnly: true, secure: false });
    res.status(200).json({ message: "Logged out successfully" });
}


module.exports = { registerUser, validationEmailUser, loginUser, authMiddleware, refreshServerToken, logoutUser };

