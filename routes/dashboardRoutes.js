import express from 'express';
import { getProdukBanyakDibeliDanJumlahThnSebelumnya, getCustomerOrderTerbanyakThnSebelumnya, getCustomerNilaiOrderTerbesarThnSebelumnya, getCustomerJumlahItemProdukTerbanyakThnSebelumnya, getProdukTerlarisThnSebelumnya, getProfitPenjualanBulananThnSebelumnya, getJumlahPenjualanBulananThnSebelumnya, getJumlahOrderBulananCustomerThnSebelumnya, getTotalNominalOrderBulananCustomer, getJumlahLayananBulananKasirThnSebelumnya} from "../controllers/dashboardController.js";

const router = express.Router();

router.get("/produk-banyak-dibeli", getProdukBanyakDibeliDanJumlahThnSebelumnya);
router.get("/customer-order-terbanyak", getCustomerOrderTerbanyakThnSebelumnya);
router.get("/customer-nilai-order-terbesar", getCustomerNilaiOrderTerbesarThnSebelumnya);
router.get("/customer-jumlah-item-produk-terbanyak", getCustomerJumlahItemProdukTerbanyakThnSebelumnya);
router.get("/10-produk-terlaris", getProdukTerlarisThnSebelumnya);
router.get("/profit-penjualan-bulanan", getProfitPenjualanBulananThnSebelumnya);
router.get("/jumlah-penjualan-bulanan", getJumlahPenjualanBulananThnSebelumnya);
router.get("/jumlah-order-bulanan-customer", getJumlahOrderBulananCustomerThnSebelumnya);
router.get("/nominal-order-bulanan-customer", getTotalNominalOrderBulananCustomer);
router.get("/jumlah-layanan-bulananan-kasir", getJumlahLayananBulananKasirThnSebelumnya)
export default router;