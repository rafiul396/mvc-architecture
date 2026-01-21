const User = require("../models/user.model")

// create users
exports.createUsers = async (req, res) => {
    try {
        const user = await User.create(req.body);
        res.status(201).json(user);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// get users
exports.getUsers = async (req, res) => {
    const users = await User.find();
    res.json(users);
}

// update users
exports.updatedUsers = async (req, res) => {
    try {
        const {id} = req.params;
        const updates = req.body;

        const user = await User.findByIdAndUpdate(id , updates, {
            new: true,
            runValidators: true
        })

        if(!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        res.json(user)

    } catch (error) {
    res.status(400).json({ message: error.message });
  }
}