import React, { useEffect, useState } from "react"
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import axios from "axios";



export default function Shopping_state() {
    const [data, setData] = useState([]);
    const [cart, setCart] = useState([]);
    useEffect(() => {
        const fetchData = async () => {
            try {
                const res = await axios.get("http://localhost:3000/shopping");
                setData(res.data);
            } catch (err) {
                console.error(err);
            }
        }
        fetchData();
    }, [])


    const addToCart = (product) => {
        setCart((prev) => {
            const found = prev.find((item) => item.title === product.title);

            return found
                ? prev.map((item) =>
                    item.title === product.title ? { ...item, qty: item.qty + 1 } : item
                )
                : [...prev, { ...product, qty: 1 }];
        });
    };


    const incrementQty = (idx) => {
        setCart((prev) =>
            prev.map((item, i) =>
                i === idx ? { ...item, qty: item.qty + 1 } : item
            )
        );
    };


    const decrementQty = (idx) => {
        setCart((prev) =>
            prev.map((item, id) =>
                id === idx ? { ...item, qty: item.qty - 1 } : item
            ).filter((item) => item.qty > 0)
        );
    };

    const removeItem = (idx) => {
        setCart((prev) => prev.filter((item, id) => id !== idx));
    }

    return (
        <>
            <h1 style={{ textAlign: "center", marginTop: 40 }}>Shopping State Management</h1>
            <br /><br />
            <div className="container">
                <div className="row">
                    {data.map((item) => (
                        <div className="card" key={item.id} style={{ width: 300, margin: 20, borderRadius: 20, height: 250 }}>
                            <div className="card-body">
                                <h5 className="card-title">{item.title}</h5>
                                <p className="card-text">{item.description}</p>
                                <p className="card-text">{item.price}</p>
                                <button className="btn btn-primary" onClick={() => addToCart(item)}>Add to Cart</button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
            <div className="container my-5">
                <table className="table table-striped">
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Title</th>
                            <th>Price</th>
                            <th>Quantity</th>
                            <th>Operations</th>
                            <th>Remove</th>
                        </tr>
                    </thead>
                    <tbody>
                        {cart.map((item, index) => (
                            <tr key={item.id}>
                                <td>{index + 1}</td>
                                <td>{item.title}</td>
                                <td>{item.price}</td>
                                <td>{item.qty}</td>
                                <td>
                                    <button className="btn btn-primary" onClick={() => { incrementQty(index) }}>+</button> &nbsp;
                                    <button className="btn btn-warning" onClick={() => { decrementQty(index) }}>-</button>
                                </td>
                                <td>
                                    <button className="btn btn-danger" onClick={() => { removeItem(index) }}>Remove</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </>
    )
}