import express from "express";
import { User } from "../model/User.js";

const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const users = await User.findAll();
    res.json(users);
  } catch (error) {
    console.log(error);
    res.status(500).json(error);
  }
});

router.post("/", async (req, res) => {
  try {
    const data = req.body;
    const response = await User.create(data);
    res.status(201).json(response);
  } catch (error) {
    console.log(error);
    res.status(500).json(error);
  }
});

router.get("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const user = await User.findByPk(id);
    if(!user) {
        res.status(404).json({message: "User not found"});
    }
    res.status(200).json(user);
  } catch (error) {
    res.status(500).json(error);
  }
});

router.put("/edit/:id", async (req, res) => {
    try {
        const {id} = req.params;
        const newUserData = req.body;
        const response = await User.update(req.body, {where: {id}});
        const newUser = await User.findByPk(id);
        res.json(newUser);
    } catch (error) {
        res.status(500).json(error);
    }
});


router.delete("/delete/:id", async (req, res) => {
    try {
        const {id} = req.params;
        const response = await User.destroy({where: {id}});
        res.json(response);
    } catch (error) {
        console.log(error);
        res.status(500).json({message: "Error while deleting user"});
    }
})

export default router;
