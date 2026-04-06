import express from 'express';
import { getPenjualan, savePenjualan, getPenjualanById, updatePenjualan, deletePenjualan } from '../controllers/penjualanController.js';

const router = express.Router();

router.get("/", getPenjualan);
router.post("/", savePenjualan);
router.get("/:id", getPenjualanById);
router.put("/:id", updatePenjualan);
router.delete("/:id", deletePenjualan);
export default router;