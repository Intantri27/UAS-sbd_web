import db from "../config/db.js";

// nomer 1 produk paling banyak dibeli dan jumlah nya pada tahun sebelumnya
export const getProdukBanyakDibeliDanJumlahThnSebelumnya = (req, res) => {
    const sql = `SELECT p.product_name, x.total_dibeli
    FROM (
    SELECT od.product_id, SUM(od.qty) AS total_dibeli
    FROM order_details od
    JOIN orders o ON od.order_id = o.order_id
    WHERE YEAR(o.order_date) = YEAR(CURDATE()) - 1
    GROUP BY product_id
    ) x
    JOIN products p ON p.product_id = x.product_id
    WHERE x.total_dibeli = (
    SELECT MAX(total_dibeli)
    FROM (
    SELECT od.product_id, SUM(od.qty) AS total_dibeli
    FROM order_details od
    JOIN orders o ON o.order_id = od.order_id
    WHERE YEAR(o.order_date) = YEAR(CURDATE()) - 1
    GROUP BY product_id
    ) t 
    );`
    db.query(sql, (err, results) =>{
        if (err) {
            console.error("database error:", err);
            return res.status(500).json({message: "internal server error"});
        }
        res.json(results);
    });
};//

// nomer 2 customer paling banyak order beserta jumlahnya pada tahun sebelumnya
export const getCustomerOrderTerbanyakThnSebelumnya = (req, res) => {
    const sql = `
    SELECT c.cust_name, total_order FROM 
    (SELECT cust_id, COUNT(order_id) AS total_order FROM orders WHERE YEAR(order_date) = YEAR(CURDATE()) -1 GROUP BY cust_id)
    t JOIN customers c 
    ON c.cust_id = t.cust_id WHERE total_order = (SELECT MAX(total_order) 
    FROM (SELECT cust_id, COUNT(order_id) AS total_order FROM orders WHERE YEAR(order_date) = YEAR(CURDATE())-1 GROUP BY cust_id) x);`
    db.query(sql, (err, results) => {
        if (err) {
            console.error("database error:", err);
            return res.status(500).json({ message: "internal server error" });
        }
        res.json(results);
    });
};

//nomer 3 siapa yang paling banyak besar nilai ordernya beserta nominalnya pada tahun sebelumnya
export const getCustomerNilaiOrderTerbesarThnSebelumnya = (req, res) => {
    const sql = `
    SELECT t.cust_name, t.nominal_order FROM 
    (SELECT c.cust_name, SUM(od.qty * od.price) AS nominal_order 
    FROM orders o INNER JOIN order_details od 
    ON od.order_id = o.order_id 
    INNER JOIN customers c ON c.cust_id = o.cust_id 
    WHERE YEAR(o.order_date) = YEAR(CURDATE())-1 
    GROUP BY c.cust_name) t
    WHERE t.nominal_order = (SELECT MAX(nominal_order) FROM 
    (SELECT c.cust_name, SUM(od.qty * od.price) AS nominal_order 
    FROM orders o INNER JOIN order_details od ON od.order_id = o.order_id 
    INNER JOIN customers c ON c.cust_id = o.cust_id 
    WHERE YEAR(o.order_date) = YEAR(CURDATE())-1 
    GROUP BY c.cust_name) x
    );` 
    db.query(sql, (err, results) => {
        if (err) {
            console.error("database error:", err);
            return res.status(500).json({ message: "internal server error" });
        }
        res.json(results);
    });
};

//nomer 4 siapa yang jumlah item produk ordernya paling banyak beserta jumlahnya pada tahun sebelumnya
export const getCustomerJumlahItemProdukTerbanyakThnSebelumnya = (req, res) => {
    const sql = `SELECT cust_name, jumlah_item
    FROM (
    SELECT c.cust_name,
    SUM(od.qty) AS jumlah_item
    FROM orders o
    INNER JOIN order_details od ON od.order_id = o.order_id
    INNER JOIN customers c ON c.cust_id = o.cust_id
    WHERE YEAR(o.order_date) = YEAR(CURDATE()) - 1
    GROUP BY c.cust_name
    ) t
    WHERE jumlah_item = (
    SELECT MAX(jumlah_item)
    FROM (
    SELECT SUM(od.qty) AS jumlah_item
    FROM orders o
    INNER JOIN order_details od ON od.order_id = o.order_id
    INNER JOIN customers c ON c.cust_id = o.cust_id
    WHERE YEAR(o.order_date) = YEAR(CURDATE()) - 1
    GROUP BY c.cust_name
    ) x
    );`
    db.query(sql, (err, results) => {
        if(err) {
            console.error("database error:", err);
            return res.status(500).json({ message: "internal server error" });
        }
        res.json(results);
    });
};

//nomer 5 10 produk terlaris beserta jumlahnya pada tahun sebelumnya
export const getProdukTerlarisThnSebelumnya = (req, res) => {
    const sql = `
    SELECT p.product_name, x.total_dibeli
    FROM (
    SELECT od.product_id, SUM(od.qty) AS total_dibeli
    FROM order_details od
    JOIN orders o ON od.order_id = o.order_id
    WHERE YEAR(o.order_date) = YEAR(CURDATE()) - 1
    GROUP BY od.product_id
    ) x
    JOIN products p ON p.product_id = x.product_id
    ORDER BY x.total_dibeli DESC
    LIMIT 10;`
    db.query(sql, (err, results) =>{
        if (err) {
            console.error("database error:", err);
            return res.status(500).json({ message: "internal server error" });
        }
        res.json(results);
    });
};

//nomer 6 tampilan profit penjualan bulanan di tahun sebelumnya untuk setiap produk
export const getProfitPenjualanBulananThnSebelumnya = (req, res) => {
    const sql = `
    SELECT product_name,
    SUM(CASE WHEN bulan = 1  THEN subtotal ELSE 0 END) AS Jan,
    SUM(CASE WHEN bulan = 2  THEN subtotal ELSE 0 END) AS Feb,
    SUM(CASE WHEN bulan = 3  THEN subtotal ELSE 0 END) AS Mar,
    SUM(CASE WHEN bulan = 4  THEN subtotal ELSE 0 END) AS Apr,
    SUM(CASE WHEN bulan = 5  THEN subtotal ELSE 0 END) AS Mei,
    SUM(CASE WHEN bulan = 6  THEN subtotal ELSE 0 END) AS Jun,
    SUM(CASE WHEN bulan = 7  THEN subtotal ELSE 0 END) AS Jul,
    SUM(CASE WHEN bulan = 8  THEN subtotal ELSE 0 END) AS Agt,
    SUM(CASE WHEN bulan = 9  THEN subtotal ELSE 0 END) AS Sep,
    SUM(CASE WHEN bulan = 10 THEN subtotal ELSE 0 END) AS Okt,
    SUM(CASE WHEN bulan = 11 THEN subtotal ELSE 0 END) AS Nov,
    SUM(CASE WHEN bulan = 12 THEN subtotal ELSE 0 END) AS Des
    FROM (
    SELECT p.product_name,
    MONTH(o.order_date) AS bulan,
    od.qty * od.price AS subtotal
    FROM order_details od
    JOIN orders o ON o.order_id = od.order_id
    JOIN products p ON p.product_id = od.product_id
    WHERE YEAR(o.order_date) = YEAR(CURDATE()) - 1
    ) t
    GROUP BY product_name
    ORDER BY product_name;
    `;
    db.query(sql, (err, results) =>{
        if (err) {
            console.error("database error:", err);
            return res.status(500).json({ message: "internal server error" });
        }
        res.json(results);
    });
};


//nomer 7 tampilan jumlah penjualan bulanan di tahun sebelumnya untuk setiap produk
export const getJumlahPenjualanBulananThnSebelumnya = (req, res) => {
    const sql = `
    SELECT product_name,
    SUM(CASE WHEN bulan = 1  THEN qty ELSE 0 END) AS Jan,
    SUM(CASE WHEN bulan = 2  THEN qty ELSE 0 END) AS Feb,
    SUM(CASE WHEN bulan = 3  THEN qty ELSE 0 END) AS Mar,
    SUM(CASE WHEN bulan = 4  THEN qty ELSE 0 END) AS Apr,
    SUM(CASE WHEN bulan = 5  THEN qty ELSE 0 END) AS Mei,
    SUM(CASE WHEN bulan = 6  THEN qty ELSE 0 END) AS Jun,
    SUM(CASE WHEN bulan = 7  THEN qty ELSE 0 END) AS Jul,
    SUM(CASE WHEN bulan = 8  THEN qty ELSE 0 END) AS Agt,
    SUM(CASE WHEN bulan = 9  THEN qty ELSE 0 END) AS Sep,
    SUM(CASE WHEN bulan = 10 THEN qty ELSE 0 END) AS Okt,
    SUM(CASE WHEN bulan = 11 THEN qty ELSE 0 END) AS Nov,
    SUM(CASE WHEN bulan = 12 THEN qty ELSE 0 END) AS Des
    FROM (
    SELECT p.product_name,
    MONTH(o.order_date) AS bulan,
    od.qty
    FROM order_details od
    JOIN orders o ON o.order_id = od.order_id
    JOIN products p ON p.product_id = od.product_id
    WHERE YEAR(o.order_date) = YEAR(CURDATE()) - 1
    ) t
    GROUP BY product_name
    ORDER BY product_name;
    `;
    db.query(sql, (err, results) =>{
        if (err) {
            console.error("database error:", err);
            return res.status(500).json({ message: "internal server error" });
        }
        res.json(results);
    });
};


//nomer 8 tampilan jumlah order bulanan di tahun sebelumnya untuk setiap customer
export const getJumlahOrderBulananCustomerThnSebelumnya = (req, res) => {
    const sql = `
    SELECT customer,
    SUM(CASE WHEN bulan = 1  THEN 1 ELSE 0 END) AS Jan,
    SUM(CASE WHEN bulan = 2  THEN 1 ELSE 0 END) AS Feb,
    SUM(CASE WHEN bulan = 3  THEN 1 ELSE 0 END) AS Mar,
    SUM(CASE WHEN bulan = 4  THEN 1 ELSE 0 END) AS Apr,
    SUM(CASE WHEN bulan = 5  THEN 1 ELSE 0 END) AS Mei,
    SUM(CASE WHEN bulan = 6  THEN 1 ELSE 0 END) AS Jun,
    SUM(CASE WHEN bulan = 7  THEN 1 ELSE 0 END) AS Jul,
    SUM(CASE WHEN bulan = 8  THEN 1 ELSE 0 END) AS Agt,
    SUM(CASE WHEN bulan = 9  THEN 1 ELSE 0 END) AS Sep,
    SUM(CASE WHEN bulan = 10 THEN 1 ELSE 0 END) AS Okt,
    SUM(CASE WHEN bulan = 11 THEN 1 ELSE 0 END) AS Nov,
    SUM(CASE WHEN bulan = 12 THEN 1 ELSE 0 END) AS Des
    FROM (
    SELECT c.cust_name AS customer,
    MONTH(o.order_date) AS bulan
    FROM orders o
    JOIN customers c ON c.cust_id = o.cust_id
    WHERE YEAR(o.order_date) = YEAR(CURDATE()) - 1
    ) t
    GROUP BY customer
    ORDER BY customer;
    `;
    db.query(sql, (err, results) =>{
        if (err) {
            console.error("database error:", err);
            return res.status(500).json({ message: "internal server error" });
        }
        res.json(results);
    });
};


//nomer 9 tampilan total nominal order bulanan di tahun sebelumnya untuk setiap customer
export const getTotalNominalOrderBulananCustomer = (req, res) => {
    const sql = `
    SELECT customer,
    SUM(CASE WHEN bulan = 1  THEN total ELSE 0 END) AS Jan,
    SUM(CASE WHEN bulan = 2  THEN total ELSE 0 END) AS Feb,
    SUM(CASE WHEN bulan = 3  THEN total ELSE 0 END) AS Mar,
    SUM(CASE WHEN bulan = 4  THEN total ELSE 0 END) AS Apr,
    SUM(CASE WHEN bulan = 5  THEN total ELSE 0 END) AS Mei,
    SUM(CASE WHEN bulan = 6  THEN total ELSE 0 END) AS Jun,
    SUM(CASE WHEN bulan = 7  THEN total ELSE 0 END) AS Jul,
    SUM(CASE WHEN bulan = 8  THEN total ELSE 0 END) AS Agt,
    SUM(CASE WHEN bulan = 9  THEN total ELSE 0 END) AS Sep,
    SUM(CASE WHEN bulan = 10 THEN total ELSE 0 END) AS Okt,
    SUM(CASE WHEN bulan = 11 THEN total ELSE 0 END) AS Nov,
    SUM(CASE WHEN bulan = 12 THEN total ELSE 0 END) AS Des
    FROM (
    SELECT c.cust_name AS customer,
    MONTH(o.order_date) AS bulan,
    o.total
    FROM orders o
    JOIN customers c ON c.cust_id = o.cust_id
    WHERE YEAR(o.order_date) = YEAR(CURDATE()) - 1
    ) t
    GROUP BY customer
    ORDER BY customer;
    `;
    db.query(sql, (err, results) =>{
        if (err) {
            console.error("database error:", err);
            return res.status(500).json({ message: "internal server error" });
        }
        res.json(results);
    });
};

//nomer 10 tampilan jumlah layanan bulanan di tahun sebelumnya untuk setiap kasir
export const getJumlahLayananBulananKasirThnSebelumnya = (req, res) => {
    const sql = `
    SELECT 
    c.username AS kasir,
    t.bulan,
    t.jumlah_layanan
    FROM (
    SELECT 
    o.user_id,
    MONTH(o.order_date) AS bulan,
    COUNT(o.order_id) AS jumlah_layanan
    FROM orders o
    WHERE YEAR(o.order_date) = YEAR(CURDATE()) - 1
    GROUP BY o.user_id, MONTH(o.order_date)
    ) t
    INNER JOIN cashiers c ON c.user_id = t.user_id
    ORDER BY c.username, t.bulan;`

    db.query(sql, (err, results) =>{
        if (err) {
            console.error("database error:", err);
            return res.status(500).json({ message: "internal server error" });
        }
        res.json(results);
    });
}