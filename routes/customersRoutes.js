import express from "express";
import { getCustomer, saveCustomer, getCustomerById, updateCustomer, deleteCustomer } from "../controllers/customersConstroller.js";

const router = express.Router();

router.get("/", getCustomer);
router.post("/", saveCustomer);
router.get("/:id", getCustomerById);
router.put("/:cust_id", updateCustomer);
router.delete("/:id", deleteCustomer);

export default router;