import db from "../config/db.js";

export const getCustomer = (req, res) => {
    db.query("SELECT * FROM customers", (err, results) => {
        if (err) {
            return res.status(500).json({ message: "Internal server error" });
        }
        res.json(results);
    });
};
//isi data
export const saveCustomer = (req, res) => {
    const { cust_id, cust_name, address, place_of_birth, date_of_birth, contact_number, email, gender_id} = req.body;

    db.query(
        "INSERT INTO customers (cust_id, cust_name, address, place_of_birth, date_of_birth, contact_number, email, gender_id) VALUES (?, ?, ?, ?, ?, ?, ?, ?)",
        [cust_id, cust_name, address, place_of_birth, date_of_birth, contact_number, email, gender_id],
        (err) => {
            if (err) {
                return res.status(500).json({ message: err });
            }
            res.json({ cust_id: cust_id, cust_name: cust_name, address: address, place_of_birth: place_of_birth, date_of_birth: date_of_birth, contact_number: contact_number, email: email, gender_id: gender_id, message: "Customer berhasil ditambahkan" });
        }
    )
};

//show data by id
export const getCustomerById = (req, res) => {
    const {id} = req.params;
    db.query("SELECT * FROM customers WHERE CUST_ID = ?", [id], (err, results) => {
        if (err) {
            return res.status(500).json({ message: err});
        }
        if (results.length === 0) {
            return res.status(404).json({ message: "Customer not found"});
        }
        res.json(results[0]);
    });
};

//update data
export const updateCustomer = (req, res) => {
    const { cust_id } = req.params;
    const { cust_name, address, place_of_birth, date_of_birth, contact_number, email, gender_id } = req.body;

    db.query("UPDATE customers SET cust_name=?, address=?, place_of_birth=?, date_of_birth=?, contact_number=?, email=?, gender_id=? WHERE cust_id=?", 
        [cust_name, address, place_of_birth, date_of_birth, contact_number, email, gender_id, cust_id], (err, results) => {
        if (err) {
            return res.status(500).json({ message: err });
        }

        if (results.affectedRows === 0) {
            return res.status(404).json({ message: "Update gagal, ID tidak ditemukan" });
        }

        res.json({ message: "update berhasil", data: req.body });
    });
};

//hapus data
export const deleteCustomer = (req, res) => {
    const { id } = req.params;
    db.query("DELETE FROM customers WHERE CUST_ID=?", [id], (err) => {
        if (err) {
            return res.status(500).json({ message: err });
        }
        res.json({ message: "Customer deleted successfully" });
    });
}
