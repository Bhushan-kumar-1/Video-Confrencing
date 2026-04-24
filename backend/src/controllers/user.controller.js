import httpStatus from "http-status";
import { user } from "../models/user.model.js";
import bcrypt, {hash} from "bcrypt";

import crypto from "crypto";
import { Meeting } from "../models/meeting.model.js";

const login = async (req, res) => {
    const {username, password} = req.body;

    if(!username || !password){
        return res.status(400).json({message: "Please provide username and password"});
    }

    try {
        const User = await user.findOne({ username });
        if(!User){
            return res.status(httpStatus.NOT_FOUND).json({message: "User not found"});
        }

        let isPasswordCorrect = await bcrypt.compare(password, User.password); 

        if(isPasswordCorrect){
            let token = crypto.randomBytes(20).toString("hex");

            User.token = token;
            await User.save();
            return res.status(httpStatus.OK).json({ token: token });
        } else{
            return res.status(httpStatus.UNAUTHORIZED).json({message: "Invalid password"});
        }

    } catch(e){
        return res.status(500).json({message: `Something went wrong ${e}`});
    }
}

const register = async (req, res) => {
    const {name, username, password} = req.body;

    try{
        const existingUser = await user.findOne({username});
        if(existingUser){
            return res.status(httpStatus.FOUND).json({message: "User already exists"});
        }
        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = new user({
            name: name,
            username: username,
            password: hashedPassword,
        });

        await newUser.save();

        res.status(httpStatus.CREATED).json({message: "User Registered"});

    }catch(e){
        res.json({message: `something went wrong ${e}`});
    }
}

const getUserHistory = async (req, res) => {
    const { token } = req.query;
    try {
        const User = await user.findOne({ token });
        const meetings = await Meeting.find({user_id: useImperativeHandleser.username});
        res.json(meetings);
    } catch (e) {
        res.status(500).json({message: `Something went wrong ${e}`});
    }
}

const addToUserHistory = async (req, res) => {
    const { token, meeting_code } = req.body;
    try {
        const User = await user.findOne({ token : token });

        const newMeeting = new Meeting({
            user_id: User.username,
            meetingCode: meeting_code
        })

        await newMeeting.save();

        res.status(httpStatus.CREATED).json({message: "Added to history"});
    } catch (e) {
        res.status(500).json({message: `Something went wrong ${e}`});
    }
}


export { login, register, getUserHistory, addToUserHistory  };