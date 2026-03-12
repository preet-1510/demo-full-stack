import express from "express";
import {sequelize} from "./config/db.js";
import userRouter from "./route/userRoute.js";
import cors from "cors";

const app = express();
const PORT = 5432;

app.use(cors());
app.use(express.json());

const start = async () => {
    try {
        await sequelize.authenticate();
        console.log("DB connected");

        await sequelize.sync();

        app.listen(PORT, () => console.log(`App is listening at port: ${PORT}`));
    } catch (error) {
        console.log(error);
        console.log("Connection unsuccessfull");
    }
}

start();

app.use("/users", userRouter);