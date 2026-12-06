
import React from 'react';
import { Link } from 'react-router-dom';
import './Inventory.css';

const Inventory = () => {

  const inventoryModules = [
    {
      icon: 'fa-boxes-stacked',
      title: 'Products',
      description: 'View, manage and track all your gold products.',
      link: '/dashboard/inventory/view-products',
      button: 'View Products'
    },
    {
      icon: 'fa-circle-plus',
      title: 'Add Stocks',
      description: 'Add new gold stock and update inventory records.',
      link: '/dashboard/inventory/add-stocks',
      button: 'Add New Stock'
    },
    {
      icon: 'fa-cart-shopping',
      title: 'Sell Stocks',
      description: 'Manage gold stock sales and inventory transactions.',
      link: '/dashboard/inventory/sell-stocks',
      button: 'Sell Stock'
    }
  ];

  return (
    <div className="inventory-container">

      <div className="inventory-welcome">
        <div>
          <span className="inventory-label">GOLDCRAFT MANAGEMENT</span>
          <h1>Inventory Management</h1>
          <p>Manage your gold products, stock entries and sales.</p>
        </div>

        <div className="inventory-main-icon">
          <i className="fa-solid fa-warehouse"></i>
        </div>
      </div>

      <div className="inventory-heading">
        <h2>Inventory Operations</h2>
        <p>Select an option to continue</p>
      </div>

      <div className="inventory-cards">

        {inventoryModules.map((item, index) => (
          <div className="inventory-card" key={index}>

            <div className="inventory-card-icon">
              <i className={`fa-solid ${item.icon}`}></i>
            </div>

            <h2>{item.title}</h2>

            <p>{item.description}</p>

            <Link to={item.link} className="inventory-link">
              {item.button}
              <i className="fa-solid fa-arrow-right"></i>
            </Link>

          </div>
        ))}

      </div>

      <div className="inventory-footer">
        <i className="fa-solid fa-shield-halved"></i>
        Goldcraft Secure Inventory Management
      </div>

    </div>
  );
};

export default Inventory;
