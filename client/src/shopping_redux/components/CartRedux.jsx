import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchShopping, addToCart, incrementItem, decrementItem, removeItem } from "../features/shoppingSlice";

export default function CartRedux() {
  const dispatch = useDispatch();
  const { items, cart } = useSelector((state) => state.shopping);

  useEffect(() => {
    dispatch(fetchShopping());
  }, [dispatch]);

  return (
    <>
      <h1 style={{ textAlign: "center", marginTop: 40 }}>Shopping Redux</h1>
      <br /><br />
      <div className="container">
        <div className="row">
          {items.map((item) => (
            <div
              className="card"
              key={item.id}
              style={{ width: 300, margin: 20, borderRadius: 20, height: 250 }}
            >
              <div className="card-body">
                <h5 className="card-title">{item.title}</h5>
                <p className="card-text">{item.description}</p>
                <p className="card-text">{item.price}</p>
                <button
                  className="btn btn-primary"
                  onClick={() => dispatch(addToCart(item))}
                >
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Cart Table */}
      <div className="container my-5">
        <h3>Cart</h3>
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
                    <button className="btn btn-success" onClick={()=>dispatch(incrementItem(item))}>+</button>{" "}
                    <button className="btn btn-warning" onClick={()=>dispatch(decrementItem(item))}>-</button>
                </td>
                <td>
                    <button className="btn btn-danger" onClick={()=>dispatch(removeItem(item))}>Remove</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
