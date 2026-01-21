const express = require("express")
const {
    createUsers,
     getUsers,
     updatedUsers
} = require("../controllers/user.controllers")

const router = express.Router();

router.post("/", createUsers)
router.get("/", getUsers)
router.patch("/:id", updatedUsers)


module.exports = router;