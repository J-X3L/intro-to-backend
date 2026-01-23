import { User } from '../models/user.models.js';

const registerUser = async (req, res) => {
    try {
        const { username, email, password } = req.body;

        //basic validation

        if(!username || !email || !password) {
            return res.status(400).json({ message: "All fields are important!"})
        }
        // check if the user already exists in DB

        const existing =  await User.findOne({ email: email.toLowerCaser()})
        if(existing) {
            return res.status(400).json({ message: "user already exists!"})
        }

        //create a user if they dont exist * small u in user means a user while U in User means all user 
        const user = await User.create({
            username, 
            email: email.toLowerCase(),
            password, 
            loggedIn: false, 
        })
        
        //user created successfully
        res.status(201).json({message: "User registered", user: {id: user._id, email: user.email, username: user.username}})

    } catch (error) {
        res.status(500).json({ message: "Internal server error", error: error.message})
    }
} 

export { registerUser };