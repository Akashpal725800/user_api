import express from "express";
import { testAPI , create, update, deleteUser} from "../controller/userController.js";
const router = express.Router(); 
router.post("/create",create)
router.get("/getAllUsers", testAPI);

router.put("/update/:id",update)
router.delete("/delete/:id",deleteUser)
export default router;
