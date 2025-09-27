import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { decrementQty, fetchBillings, incrementQty, additem, decrement } from "../features/billingSlice";

export default function BillingRedux() {
  const { items, qty } = useSelector((state) => state.billing);
  const dispatch = useDispatch();

  // Calculate grand total
  const grandTotal = items.reduce(
    (sum, item, index) => sum + (qty[index] || 0) * item.price,
    0
  );

  const [formData, setFormData] = useState({
    name: "",
    price: ""
  });  

  const handleChange = (e) =>{
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  const handleSubmit = (e) => { 
    e.preventDefault();
    try{
      dispatch(additem(formData));

    }catch(err)
    {
      console.error(err);
    }
  }

  useEffect(() => {
    dispatch(fetchBillings());
  }, [dispatch,handleSubmit]);

  return (
    <div className="container">

      <h1 style={{ textAlign: "center", marginTop: 40 }}>Billing Redux Toolkit</h1>

      <form onSubmit={handleSubmit} className="my-5">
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
          {items.map((item, index) => (
            <tr key={index}>
              <td>{index + 1}</td>
              <td>{item.name}</td>
              <td>{item.price}</td>
              <td>
                <button onClick={() => dispatch(incrementQty(index))}>+</button>
                &nbsp;
                <button onClick={() => dispatch(decrement(index,item._id))}>-</button>
              </td>
              <td>{qty[index] || 0}</td>
              <td>{(qty[index] || 0) * item.price}</td>
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr>
            <td colSpan="5" className="text-end"><b>Grand Total:</b></td>
            <td>{grandTotal}</td>
          </tr>
        </tfoot>
      </table>
    </div>
  );
}
