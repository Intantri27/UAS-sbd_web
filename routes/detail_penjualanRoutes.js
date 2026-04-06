import express from 'express';
import { getDetailPenjualan, saveDetailPenjualan, getDetailPenjualanById, updateDetailPenjualan, deleteDetailPenjualan } from "../controllers/detail_penjualanController.js";

const router =express.Router();

router.get("/", getDetailPenjualan);
router.post("/", saveDetailPenjualan);
router.get("/:id", getDetailPenjualanById);
router.put("/:id", updateDetailPenjualan);
router.delete("/:id", deleteDetailPenjualan);
export default router;