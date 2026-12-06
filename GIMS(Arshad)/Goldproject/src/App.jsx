import React from 'react';
import { Routes, Route } from 'react-router-dom';

// Admin Components
import Layout from './Components/Layout/Layout';
import Home from './Components/Home/Home';
import Profile from './Components/Home/Profile/Profile';
import AddGST from './Components/Home/AddGST/AddGST';
import Commission from './Components/Home/Commission/Commission';
import GoldRated from './Components/Home/GoldRated/GoldRated';

import Connections from './Components/Connections/Connections';
import AddConsumer from './Components/Connections/AddConsumer/AddConsumer';
import AddSupplier from './Components/Connections/AddSupplier/AddSupplier';

import Inventory from './Components/Inventory/Inventory';
import ViewProducts from './Components/Inventory/ViewProducts/ViewProducts';
import AddStocks from './Components/Inventory/AddStocks/AddStocks';
import SellStocks from './Components/Inventory/SellStocks/SellStocks';

import Accounts from './Components/Accounts/Accounts';
import CustomerList from './Components/Accounts/CustomerList/CustomerList';
import SupplierList from './Components/Accounts/SupplierList/SupplierList';

import Reports from './Components/Reports/Reports';
import InvoicePage from './Components/Reports/InvoicePage/InvoicePage';

import Register from './Components/Register/Register';
import Login from './Components/Login/Login';
import DefaultContent from './Components/DefaultContent/DefaultContent';
import MyAccount from './Components/MyAccount/MyAccount';

// Customer Components
import CustomerLayout from './Components/Customer/CustomerLayout';
import CustomerHome from './Components/Customer/CustomerHome';
import CustomerProducts from './Components/Customer/CustomerProducts';
import CustomerTransactions from './Components/Customer/CustomerTransactions';
import CustomerAccount from './Components/Customer/CustomerAccount';

const App = () => {
  return (
    <Routes>

      {/* Authentication Routes */}
      <Route path="/" element={<Register />} />
      <Route path="/login" element={<Login />} />

      {/* Admin Dashboard Routes */}
      <Route path="/dashboard" element={<Layout />}>
        <Route index element={<DefaultContent />} />

        <Route path="home" element={<Home />} />
        <Route path="profile" element={<Profile />} />
        <Route path="add-gst" element={<AddGST />} />
        <Route path="my-account" element={<MyAccount />} />
        <Route path="commission" element={<Commission />} />
        <Route path="gold-rated" element={<GoldRated />} />

        {/* Connections */}
        <Route path="connections" element={<Connections />} />
        <Route path="connections/add-consumer" element={<AddConsumer />} />
        <Route path="connections/add-supplier" element={<AddSupplier />} />

        {/* Inventory */}
        <Route path="inventory" element={<Inventory />} />
        <Route path="inventory/view-products" element={<ViewProducts />} />
        <Route path="inventory/add-stocks" element={<AddStocks />} />
        <Route path="inventory/sell-stocks" element={<SellStocks />} />

        {/* Accounts */}
        <Route path="accounts" element={<Accounts />} />
        <Route path="accounts/customer-list" element={<CustomerList />} />
        <Route path="accounts/supplier-list" element={<SupplierList />} />

        {/* Reports */}
        <Route path="reports" element={<Reports />} />
        <Route
          path="invoicePage/:id/:supplierName"
          element={<InvoicePage />}
        />
      </Route>

      {/* Customer Dashboard Routes */}
      <Route path="/customer" element={<CustomerLayout />}>
        <Route index element={<CustomerHome />} />
        <Route path="products" element={<CustomerProducts />} />
        <Route path="transactions" element={<CustomerTransactions />} />
        <Route path="account" element={<CustomerAccount />} />
      </Route>

    </Routes>
  );
};

export default App;