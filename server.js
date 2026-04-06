import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import customerRoutes from "./routes/customersRoutes.js";
import productRoutes from "./routes/productRoutes.js";
import categoryRoutes from "./routes/categoryRoutes.js";
import penjualanRoutes from "./routes/penjualanRoutes.js";
import detailPenjualan from "./routes/detail_penjualanRoutes.js";
import dashboardRoutes from "./routes/dashboardRoutes.js";

dotenv.config();

const app = express();
app.use(express.json());

app.use(cors());
app.use(express.json());

app.use("/customers", customerRoutes);
app.use("/products", productRoutes);
app.use("/categories", categoryRoutes);
app.use("/penjualan", penjualanRoutes);
app.use("/detail_penjualan", detailPenjualan);
app.use("/dashboard", dashboardRoutes);


app.listen(process.env.PORT, () => {
    console.log(`Server is running on port http://localhost:${process.env.PORT}`);
});
