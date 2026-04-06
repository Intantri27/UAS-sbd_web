import db from "../config/db.js";

//get all penjualan
export const getPenjualan = (req, res) => {
    db.query("SELECT * FROM orders", (err, results) => {
        if (err) {
            return res.status(500).json({ message: "Internal server error" });
        }
        res.json(results);
    });
};

//isi data
export const savePenjualan = (req, res) => {
    // Data product_id dan qty didapat dari inputan yang kamu ketik manual di form
    const { cust_id, order_date, user_id, method_id, product_id, qty } = req.body;

    // 1. Simpan Header ke tabel orders
    db.query(
        "INSERT INTO orders (CUST_ID, ORDER_DATE, USER_ID, TOTAL, METHOD_ID) VALUES (?, ?, ?, 0, ?)",
        [cust_id, order_date, user_id, method_id],
        (err, results) => {
            if (err) return res.status(500).json({ message: "Gagal membuat order header", error: err });

            const newOrderId = results.insertId;

            // 2. Gunakan PRODUCT_ID yang kamu ketik untuk mencari harga dan input ke detail
            const sqlDetail = `
                INSERT INTO ORDER_DETAILS (QTY, PRICE, ORDER_ID, PRODUCT_ID) 
                SELECT ?, PRICE, ?, PRODUCT_ID 
                FROM products WHERE PRODUCT_ID = ?`;

            db.query(sqlDetail, [qty, newOrderId, product_id], (errDetail, resultDetail) => {
                // Jika ID yang kamu ketik tidak ada di tabel products
                if (resultDetail && resultDetail.affectedRows === 0) {
                    return res.status(404).json({ message: "Product ID tidak ditemukan di database" });
                }
                if (errDetail) return res.status(500).json({ message: "Gagal mengisi detail", error: errDetail });

                // 3. Update Total Bayar dan Potong Stok
                db.query("UPDATE orders SET TOTAL = (SELECT SUM(QTY * PRICE) FROM ORDER_DETAILS WHERE ORDER_ID = ?) WHERE ORDER_ID = ?", [newOrderId, newOrderId]);
                db.query("UPDATE products SET STOCK = STOCK - ? WHERE PRODUCT_ID = ?", [qty, product_id]);

                res.json({
                    order_id: newOrderId,
                    message: "Penjualan berhasil disimpan"
                });
            });
        }
    );
};

//get order by id
export const getPenjualanById = (req, res) => {
    const {id} = req.params;

    db.query("SELECT * FROM orders WHERE ORDER_ID = ?", [id], (err, results) => {
        if (err){
            return res.status(500).json({ message: err });
        }
        if (results.length === 0) {
            return res.status(404).json({ message: "Penjualan tidak ditemukan" });
        }
        res.json(results[0]);
    });
};

//update data
export const updatePenjualan = (req, res) => {
    const { id } = req.params;
    const { cust_id, order_date, user_id, total, method_id } = req.body;

    if(!order_date || !cust_id || !user_id || !total || !method_id) {
        return  res.status(400).json({ message: "Data tidak lengkap" });
    }

    const sql = "UPDATE orders SET CUST_ID=?, ORDER_DATE=?, USER_ID=?, TOTAL=?, METHOD_ID=? WHERE ORDER_ID=?";
    
    db.query(sql, [cust_id, order_date, user_id, total, method_id, id], (err, results) => {
        if (err) {
            return res.status(500).json({ message: err });
        }
        
        if (results.affectedRows === 0) {
            return res.status(404).json({ message: "Data tidak ditemukan" });
        }

        res.json({ 
            id,
            order_date,
            cust_id,
            user_id,
            total,
            method_id,
            message: "Penjualan berhasil diupdate" 
        });
    });

};

//delete data

export const deletePenjualan = (req, res) => {
    const {id} = req.params;

    db.query("DELETE FROM orders WHERE ORDER_ID = ?", [id], (err, results) => {
        if(err) return res.status(500).json({ message: err });
        res.json({message: "Penjualan berhasil dihapus"});
    });
};