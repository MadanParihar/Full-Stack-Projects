import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import { Route, Routes } from "react-router-dom";  // ✅ FIXED HERE
import BlogStateDisplay from "./blog_state/BlogStateDisplay";
import BlogState from "./blog_state/BlogState";
import BlogStateEdit from "./blog_state/BlogStateEdit";
import BlogReduxDisplay from "./blog_redux/components/BlogReduxDisplay";
import BlogReduxForm from "./blog_redux/components/BlogReduxForm";
import { Provider } from "react-redux";
import { store } from "./blog_redux/app/store";
import BillingState from "./billing_state/BillingState";
import { billingStore } from "./billing_redux/app/store";
import BillingRedux from "./billing_redux/components/BillingRedux";
import Shopping_state from "./shopping_state/Shopping_state";
import { shoppingStore } from "./shopping_redux/app/store";
import CartRedux from "./shopping_redux/components/CartRedux";
import DisplayData from "./user/DisplayData";
import UserForm from "./user/UserForm";
import EditUser from "./user/EditUser";


function Navbar() {
  return (
    <Routes>

      <Route path="/displayuser" element={<DisplayData />} />
      <Route path="/insertuser" element={< UserForm />} />
      <Route path="/edituser/:id" element={<EditUser />} />

      <Route path="/display" element={<BlogStateDisplay />} />
      <Route path="/insert" element={<BlogState />} />
      <Route path="/edit/:id" element={<BlogStateEdit />} />

      <Route path="/displayredux" element={<Provider store={store}><BlogReduxDisplay /></Provider>} />
      <Route path="/insertredux" element={<Provider store={store}><BlogReduxForm /></Provider>} />

      <Route path="/billingstate" element={<BillingState />} />
      <Route path="/billingredux" element={<Provider store={billingStore}><BillingRedux /></Provider>} />

      <Route path="/shoppingstate" element={<Shopping_state />} />
      <Route path="/shoppingredux" element={<Provider store={shoppingStore}><CartRedux /></Provider>} />
    </Routes>
  );
}

export default Navbar;
