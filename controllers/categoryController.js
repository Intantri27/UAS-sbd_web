import db from "../config/db.js";

// get categories
export const getCategories = (req, res) => {
    db.query("SELECT * FROM product_categories", (err, results) => {
        if (err) {
            return res.status(500).json({ message: "Internal server error", error: err.message });
        }
        res.json(results);
    });
};

//isi category 
export const saveCategory = (req, res) => {
    const { CATEGORY_ID, CATEGORY } = req.body;

    if (!CATEGORY_ID || !CATEGORY) {
        return res.status(400).json({ message: "CATEGORY_ID dan CATEGORY harus diisi" });
    }
    db.query("INSERT INTO product_categories (CATEGORY_ID, CATEGORY) VALUES (?, ?)",
        [CATEGORY_ID, CATEGORY], (err) => {
        if (err) {
            return res.status(500).json({ message: err.message });
        }
        res.status(201).json({
            message: "Category berhasil ditambahkan",
            data: { CATEGORY_ID, CATEGORY }
        });
    });
};
 
//get category by id
export const getCategoryById = (req, res) => {
    const { id } = req.params; 

    db.query("SELECT * FROM product_categories WHERE CATEGORY_ID = ?", [id], (err, results) => {
        if (err) {
            return res.status(500).json({ message: err.message });
        }

        if (results.length === 0) {
            return res.status(404).json({ message: "Category tidak ditemukan" });
        }
        res.json(results[0]);
    });
};

export const productCategoriesById = (req, res) => {
    const { id } = req.params;
    db.query("SELECT * FROM products WHERE CATEGORY_ID = ?", [id], (err, results) => {
        if (err) {
            return res.status(500).json({ message: err.message });
        }
        res.json(results);
    });
}

//update category
export const updateCategory = (req, res) => {
    const { id } = req.params; 
    const { category } = req.body; 

    if (!category) {
        return res.status(400).json({ message: "Nama category baru harus diisi" });
    }

    db.query("UPDATE product_categories SET CATEGORY = ? WHERE CATEGORY_ID = ?", 
        [category, id], (err, results) => {
        if (err) return res.status(500).json({ message: err.message });

        if (results.affectedRows === 0) {
            return res.status(404).json({ message: "Gagal update, category tidak ditemukan" });
        }

        res.json({ message: "Category berhasil diupdate" });
    });
}; 

// delete category
export const deleteCategory = (req, res) => {
    const { id } = req.params;

    db.query("DELETE FROM product_categories WHERE CATEGORY_ID = ?", [id], (err, results) => {
        if (err) {
            return res.status(500).json({ 
                message: "Gagal menghapus kategori", 
                error: err.message 
            });
        }

        if (results.affectedRows === 0) {
            return res.status(404).json({ message: "Gagal menghapus, category tidak ditemukan" });
        }

        res.json({ message: "Category berhasil dihapus" });
    });
};