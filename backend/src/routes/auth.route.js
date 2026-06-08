import express from 'express';
import {signup,signin,signout} from "../controllers/auth.controller.js"

const Router = express.Router();

Router.get("/signin", signin);
Router.post("/signup", signup);
Router.post("/signout", signout);




export default Router;



// DEbQrXXZJ7bsMwiN;