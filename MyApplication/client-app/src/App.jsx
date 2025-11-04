import { useState, useEffect } from "react";
import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";

function App() {
  const [vendors, setVendors] = useState([]);
  const [vendorName, setVendorName] = useState("");
  const [shopName, setShopName] = useState("");
  const [category, setCategory] = useState("");
  const [contact, setContact] = useState("");
  const [rating, setRating] = useState("");
  const [message, setMessage] = useState("");

  const BASE_URL = "http://localhost:7000/api";

  useEffect(() => {
    fetchVendors();
  }, []);

  const fetchVendors = () => {
    axios.get(`${BASE_URL}/getVendors`)
      .then(res => setVendors(res.data))
      .catch(() => setMessage("Error fetching vendors"));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    axios.post(`${BASE_URL}/addVendor`, { vendorName, shopName, category, contact, rating })
      .then(res => {
        setMessage(res.data.status);
        setVendorName(""); setShopName(""); setCategory(""); setContact(""); setRating("");
        fetchVendors();
      })
      .catch(() => setMessage("Error adding vendor"));
  };

  const deleteVendor = (id) => {
    axios.post(`${BASE_URL}/deleteVendor`, { id })
      .then(res => {
        setMessage(res.data.status);
        fetchVendors();
      })
      .catch(() => setMessage("Error deleting vendor"));
  };

  return (
    <div className="container mt-5">
      <div className="card p-4 shadow">
        <h2 className="text-center mb-4 text-primary">🛍️ Multi-Vendor Marketplace Dashboard</h2>

        {/* Form */}
        <form onSubmit={handleSubmit} className="row g-3 mb-4">
          <div className="col-md-4">
            <input type="text" className="form-control" placeholder="Vendor Name" value={vendorName} onChange={(e) => setVendorName(e.target.value)} required />
          </div>
          <div className="col-md-4">
            <input type="text" className="form-control" placeholder="Shop Name" value={shopName} onChange={(e) => setShopName(e.target.value)} required />
          </div>
          <div className="col-md-4">
            <input type="text" className="form-control" placeholder="Category" value={category} onChange={(e) => setCategory(e.target.value)} required />
          </div>
          <div className="col-md-4">
            <input type="text" className="form-control" placeholder="Contact" value={contact} onChange={(e) => setContact(e.target.value)} required />
          </div>
          <div className="col-md-4">
            <input type="number" step="0.1" className="form-control" placeholder="Rating (1–5)" value={rating} onChange={(e) => setRating(e.target.value)} />
          </div>
          <div className="col-md-4 text-center">
            <button className="btn btn-success btn-lg w-100">Add Vendor</button>
          </div>
        </form>

        {message && <div className="alert alert-info text-center">{message}</div>}

        {/* Table */}
        <h4 className="text-center mt-4 mb-2">Vendor List</h4>
        <table className="table table-bordered text-center table-hover">
          <thead className="table-light">
            <tr>
              <th>#</th>
              <th>Vendor Name</th>
              <th>Shop Name</th>
              <th>Category</th>
              <th>Contact</th>
              <th>Rating</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {vendors.length === 0 ? (
              <tr><td colSpan="7">No vendors yet</td></tr>
            ) : (
              vendors.map((v, i) => (
                <tr key={v._id}>
                  <td>{i + 1}</td>
                  <td>{v.vendorName}</td>
                  <td>{v.shopName}</td>
                  <td>{v.category}</td>
                  <td>{v.contact}</td>
                  <td>{v.rating || "N/A"}</td>
                  <td>
                    <button className="btn btn-danger btn-sm" onClick={() => deleteVendor(v._id)}>Delete</button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default App;
