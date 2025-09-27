import React, { useEffect, useState } from "react";
import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";

export default function BillingState() {
  const [data, setData] = useState([]);
  const [qty, setQty] = useState({});
  const [formData, setFormData] = useState({
    name: "",
    price: ""
  });


  const increment = (index) => {
    setQty((prev) => ({ ...prev, [index]: (prev[index] || 0) + 1 }));
  };


  const deleteData = async (id) => {
    try {
      await axios.delete(`http://localhost:3000/billings/${id}`);
      setFormData({
        name: "",
        price: ""
      });
    }catch (err) {
      console.error(err);
    }
  }

  const decrement = (index, id) => {
    setQty((prev) => ({ ...prev, [index]: prev[index] > 0 ? prev[index] - 1 : deleteData(id) }));
  };


  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log("Item name: " + formData.name + ", Item Price: " + formData.price);
    try {
      await axios.post('http://localhost:3000/billings', formData);
      setFormData({
        name: "",
        price: ""
      });
    } catch (err) {
      console.error(err);
    }
  }

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get("http://localhost:3000/billings");
        setData(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchData();
  }, [handleSubmit]);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }


  const grandTotal = data.reduce((sum, item, i) => { return sum + (qty[i] || 0) * item.price }, 0);


  return (
    <div className="container">

      <h2 className="text-center my-4">Billing State Management</h2>

      <form onSubmit={handleSubmit}>
        <input type="text" name="name"
          placeholder="Enter Item Name"
          onChange={handleChange}
          value={formData.name}
        />
        <br /><br />
        <input type="number"
          name="price"
          placeholder="Enter Item Price"
          onChange={handleChange}
          value={formData.price}
        />
        <br /><br />
        <button className="btn btn-primary">Add Item</button>
      </form>
      <br /><br />
      <table className="table table-striped my-5">
        <thead>
          <tr>
            <th>Index</th>
            <th>Item</th>
            <th>Price</th>
            <th>Actions</th>
            <th>Quantity</th>
            <th>Subtotal</th>
          </tr>
        </thead>
        <tbody>
          {data.map((item, index) => {
            const quantity = qty[index] || 0;
            return (
              <tr key={index}>
                <td>{index + 1}</td>
                <td>{item.name}</td>
                <td>{item.price}</td>
                <td>
                  <button onClick={() => increment(index)}>+</button>&nbsp;
                  <button onClick={() => decrement(index, item._id)}>-</button>
                </td>
                <td>{quantity}</td>
                <td>{quantity * item.price}</td>
              </tr>
            );
          })}
        </tbody>
        <br /><br />
        <tfoot>
          <h3>Grand Total: <b>{grandTotal}</b></h3>
        </tfoot>
      </table>

    </div>
  );
}
