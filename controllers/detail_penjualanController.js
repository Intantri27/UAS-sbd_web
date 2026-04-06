import db from "../config/db.js";

//get detail penjualan
export const getDetailPenjualan = (req, res) => {
    db.query("SELECT * FROM ORDER_DETAILS", (err, results) => {
        if (err) {
            return res.status(500).json({ message: "Internal server error" });
        }
        res.json(results);
    });
};

//isi data detail penjualan
export const saveDetailPenjualan = (req, res) => {
    const { qty, order_id, product_id } = req.body;

    const sqlInsert = `
        INSERT INTO ORDER_DETAILS (QTY, PRICE, ORDER_ID, PRODUCT_ID) 
        SELECT ?, PRICE, ?, PRODUCT_ID 
        FROM PRODUCTS 
        WHERE PRODUCT_ID = ?`;

    db.query(sqlInsert, [qty, order_id, product_id], (err) => {
        if (err) return res.status(500).json({ message: err.message });

        const sqlUpdateTotal = `
            UPDATE ORDERS 
            SET TOTAL = (
                SELECT SUM(QTY * PRICE) 
                FROM ORDER_DETAILS 
                WHERE ORDER_ID = ?
            ) 
            WHERE ORDER_ID = ?`;

        db.query(sqlUpdateTotal, [order_id, order_id], (errUpdate) => {
            if (errUpdate) return res.status(500).json({ message: "Gagal update total di orders" });

            res.json({ 
                message: "Detail berhasil ditambahkan dan total penjualan diperbarui",
                order_id,
                product_id
            });
        });
    });
};

//get detail penjualan by id
export const getDetailPenjualanById = (req, res) => {
    const { id } = req.params; // Ini adalah order_id

    db.query('SELECT dp.*,p.PRODUCT_NAME FROM ORDER_DETAILS dp JOIN PRODUCTS p ON dp.PRODUCT_ID = p.PRODUCT_ID WHERE dp.ORDER_ID = ?', [id], (err, results) => {
        if (err) return res.status(500).json({ message: err.message });
        res.json(results);
    });
};

//update detail penjualan
export const updateDetailPenjualan = (req, res) => {
    const { id } = req.params; // ORDER_ID
    const { product_id, qty } = req.body;

    if (!product_id || !qty) {
        return res.status(400).json({ message: "Product ID dan Qty harus diisi" });
    }

    db.query('UPDATE ORDER_DETAILS SET QTY=? WHERE ORDER_ID=? AND PRODUCT_ID=?',
        [qty, id, product_id],
        (err, results) => {
            if (err) return res.status(500).json({ message: err.message });
            
            if (results.affectedRows === 0) {
                return res.status(404).json({ message: "Item tidak ditemukan untuk diupdate" });
            }   

            const sqlUpdateTotal = `
                UPDATE ORDERS 
                SET TOTAL = (
                    SELECT SUM(QTY * PRICE) 
                    FROM ORDER_DETAILS 
                    WHERE ORDER_ID = ?
                ) 
                WHERE ORDER_ID = ?`;

            db.query(sqlUpdateTotal, [id, id], (errUpdate) => {
                if (errUpdate) {
                    return res.status(500).json({ message: "Gagal memperbarui total harga" });
                }

                res.json({ 
                    order_id: id,
                    product_id: product_id,
                    qty: qty,
                    message: "Detail dan total penjualan berhasil diupdate"
                });
            });
        }
    );
};

//delete detail penjualan
export const deleteDetailPenjualan = (req, res) => {
    const {id} = req.params;
    const {product_id} = req.body;

    db.query('DELETE FROM ORDER_DETAILS WHERE ORDER_ID=? AND PRODUCT_ID=?',
        [id, product_id], (err, results) => {
            if(err) return res.status(500).json({message:err.message});

            if (results.affectedRows === 0) {
                return res.status(404).json({message:"item gagal dihapus, data tidak ditemukan"});
            }
            res.json({message:"Detail penjualan berhasil dihapus"});
    });
};