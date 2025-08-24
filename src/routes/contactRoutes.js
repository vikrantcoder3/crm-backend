import express from "express"
import {} from "../controllers/contactController.js"
import { getContacts, addContact } from "../controllers/contactController.js";  


const router  = express.Router();

router.get("/", getContacts); // Get all contacts
router.post("/", addContact); // Add new contact

export default router;
// Export the router for use in the main app
