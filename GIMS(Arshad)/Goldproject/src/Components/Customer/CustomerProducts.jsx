
import React, { useState } from "react";
import { auth, database } from "../../firebase";
import { ref, get, push, set } from "firebase/database";
import "./CustomerProducts.css";

const products = [
  { id: 3, name: "Elegant Gold Earrings", category: "Earrings", purity: "22K Gold", weight: "5.200 g", price: "₹38,000", image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=900&q=85", description: "Stylish earrings for traditional and modern outfits." },
  { id: 4, name: "Designer Gold Ring", category: "Rings", purity: "22K Gold", weight: "4.500 g", price: "₹32,000", image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=900&q=85", description: "A sophisticated gold ring with an elegant finish." },
  { id: 5, name: "Premium Gold Chain", category: "Chains", purity: "22K Gold", weight: "8.000 g", price: "₹59,000", image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=900&q=85", description: "A classic gold chain for a graceful look." },
  { id: 6, name: "Gold Pendant Set", category: "Pendants", purity: "22K Gold", weight: "3.500 g", price: "₹26,000", image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=900&q=85", description: "A delicate pendant for your jewellery collection." },
  { id: 7, name: "Classic Gold Bracelet", category: "Bracelets", purity: "22K Gold", weight: "7.500 g", price: "₹54,000", image: "https://images.unsplash.com/photo-1602173574767-37ac01994b2a?auto=format&fit=crop&w=900&q=85", description: "A premium bracelet with an elegant design." },
  { id: 8, name: "Luxury Diamond Ring", category: "Rings", purity: "18K Gold", weight: "4.000 g", price: "₹45,000", image: "https://images.unsplash.com/photo-1603561596112-0a132b757442?auto=format&fit=crop&w=900&q=85", description: "A luxury-inspired ring with a diamond-style design." },
  { id: 9, name: "Gold Hoop Earrings", category: "Earrings", purity: "22K Gold", weight: "3.800 g", price: "₹29,000", image: "https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?auto=format&fit=crop&w=900&q=85", description: "Modern hoop earrings for everyday elegance." },
  { id: 10, name: "Designer Necklace Set", category: "Necklace", purity: "22K Gold", weight: "15.000 g", price: "₹1,10,000", image: "https://images.unsplash.com/photo-1619119069152-a2b331eb392a?auto=format&fit=crop&w=900&q=85", description: "A premium necklace set for weddings and celebrations." },
  { id: 11, name: "Antique Gold Necklace", category: "Necklace", purity: "22K Gold", weight: "14.000 g", price: "₹98,000", image: "https://images.unsplash.com/photo-1599643477877-530eb83abc8e?auto=format&fit=crop&w=900&q=85", description: "An antique-inspired necklace with a traditional look." },
  { id: 12, name: "Designer Gold Bangles", category: "Bangles", purity: "22K Gold", weight: "9.500 g", price: "₹69,000", image: "https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=900&q=85", description: "Designer bangles with a stylish and graceful finish." },
  { id: 13, name: "Pearl Gold Earrings", category: "Earrings", purity: "18K Gold", weight: "4.200 g", price: "₹35,000", image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=900&q=85", description: "Beautiful pearl-inspired earrings with gold detailing." },
  { id: 14, name: "Engagement Gold Ring", category: "Rings", purity: "18K Gold", weight: "3.800 g", price: "₹42,000", image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=900&q=85", description: "An elegant ring suitable for special celebrations." },
  { id: 15, name: "Long Gold Chain", category: "Chains", purity: "22K Gold", weight: "11.000 g", price: "₹79,000", image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=900&q=85", description: "A beautiful long gold chain with a classic finish." },
  { id: 16, name: "Floral Gold Pendant", category: "Pendants", purity: "22K Gold", weight: "4.000 g", price: "₹30,000", image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=900&q=85", description: "A floral-inspired pendant with delicate detailing." },
  { id: 17, name: "Premium Gold Bracelet", category: "Bracelets", purity: "22K Gold", weight: "6.500 g", price: "₹48,000", image: "https://images.unsplash.com/photo-1602173574767-37ac01994b2a?auto=format&fit=crop&w=900&q=85", description: "A stylish bracelet for everyday and festive wear." },
  { id: 18, name: "Wedding Gold Earrings", category: "Earrings", purity: "22K Gold", weight: "6.000 g", price: "₹46,000", image: "https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?auto=format&fit=crop&w=900&q=85", description: "Elegant earrings designed for wedding occasions." },
  { id: 19, name: "Modern Gold Ring", category: "Rings", purity: "18K Gold", weight: "3.200 g", price: "₹28,000", image: "https://images.unsplash.com/photo-1603561596112-0a132b757442?auto=format&fit=crop&w=900&q=85", description: "A modern ring with a minimal and stylish appearance." },
  { id: 20, name: "Bridal Gold Necklace Set", category: "Necklace", purity: "22K Gold", weight: "20.000 g", price: "₹1,45,000", image: "https://images.unsplash.com/photo-1619119069152-a2b331eb392a?auto=format&fit=crop&w=900&q=85", description: "A bridal-inspired necklace set for memorable occasions." }
];

const CustomerProducts = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [orderQuantity, setOrderQuantity] = useState("1");
  const [orderLoading, setOrderLoading] = useState(false);
  const [orderMessage, setOrderMessage] = useState("");
  const [orderSuccess, setOrderSuccess] = useState(false);

  const categories = [
    "All", "Necklace", "Bangles", "Earrings",
    "Rings", "Chains", "Pendants", "Bracelets"
  ];

  const filteredProducts = selectedCategory === "All"
    ? products
    : products.filter((product) => product.category === selectedCategory);

  const openProduct = (product) => {
    setSelectedProduct(product);
    setOrderQuantity("1");
    setOrderMessage("");
    setOrderSuccess(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const closeProduct = () => {
    setSelectedProduct(null);
    setOrderMessage("");
    setOrderSuccess(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handlePlaceOrder = async () => {
    const user = auth.currentUser;

    if (!user) {
      setOrderMessage("Please login to place an order.");
      setOrderSuccess(false);
      return;
    }

    const quantity = Number(orderQuantity);

    if (!Number.isInteger(quantity) || quantity < 1) {
      setOrderMessage("Please enter a valid quantity.");
      setOrderSuccess(false);
      return;
    }

    try {
      setOrderLoading(true);
      setOrderMessage("");
      setOrderSuccess(false);

      const userSnapshot = await get(ref(database, `Users/${user.uid}`));
      const userData = userSnapshot.val() || {};

      const customerName =
        userData.customerName ||
        userData.username ||
        user.displayName ||
        user.email?.split("@")[0] ||
        "Customer";

      const unitPrice = Number(
        selectedProduct.price.replace(/[^\d.]/g, "")
      );

      const newOrderRef = push(
        ref(database, `CustomerOrders/${user.uid}`)
      );

      const orderData = {
        orderId: newOrderRef.key,
        customerUID: user.uid,
        customerName,
        customerEmail: user.email || "",
        productId: selectedProduct.id,
        productName: selectedProduct.name,
        category: selectedProduct.category,
        purity: selectedProduct.purity,
        productWeight: selectedProduct.weight,
        quantity,
        estimatedUnitPrice: unitPrice,
        estimatedTotal: unitPrice * quantity,
        status: "Pending",
        createdAt: new Date().toISOString()
      };

      await set(newOrderRef, orderData);

      setOrderMessage(
        "Order submitted successfully! Visit My Transactions to track your order."
      );
      setOrderSuccess(true);
      setOrderQuantity("1");

    } catch (error) {
      console.error("Order submission error:", error);
      setOrderMessage(
        error.code === "PERMISSION_DENIED"
          ? "Permission denied. Please check Firebase Rules."
          : "Unable to submit order. Please try again."
      );
      setOrderSuccess(false);

    } finally {
      setOrderLoading(false);
    }
  };

  return (
    <div className="customer-products">

      {selectedProduct ? (
        /* INDIVIDUAL PRODUCT DETAILS PAGE */
        <div className="product-detail-page">

          <button
            className="product-back-button"
            onClick={closeProduct}
          >
            <i className="fa-solid fa-arrow-left"></i>
            Back to Products
          </button>

          <div className="product-breadcrumb">
            GOLDCRAFT / CUSTOMER / PRODUCTS / {selectedProduct.category.toUpperCase()}
          </div>

          <div className="product-detail-layout">

            <div className="product-detail-photo">
              <img
                src={selectedProduct.image}
                alt={selectedProduct.name}
              />
              <span className="detail-photo-label">
                ✦ GOLDCRAFT EXCLUSIVE
              </span>
            </div>

            <div className="product-detail-information">

              <span className="detail-category">
                ✦ {selectedProduct.category}
              </span>

              <h1>{selectedProduct.name}</h1>

              <p className="detail-description">
                {selectedProduct.description}
              </p>

              <div className="detail-product-code">
                PRODUCT CODE
                <strong>
                  GC-{String(selectedProduct.id).padStart(3, "0")}
                </strong>
              </div>

              <div className="detail-specifications">
                <div>
                  <span>Gold Purity</span>
                  <strong>{selectedProduct.purity}</strong>
                </div>

                <div>
                  <span>Product Weight</span>
                  <strong>{selectedProduct.weight}</strong>
                </div>

                <div>
                  <span>Category</span>
                  <strong>{selectedProduct.category}</strong>
                </div>
              </div>

              <div className="detail-product-price">
                <span>Estimated Product Price</span>
                <strong>{selectedProduct.price}</strong>
              </div>

              <div className="detail-price-note">
                Final price and availability will be confirmed by Admin.
                This is a sample product listing.
              </div>

              <div className="detail-order-section">
                <label htmlFor="detailOrderQuantity">
                  Select Quantity (Pieces)
                </label>

                <input
                  id="detailOrderQuantity"
                  type="number"
                  min="1"
                  step="1"
                  value={orderQuantity}
                  onChange={(e) => {
                    setOrderQuantity(e.target.value);
                    setOrderMessage("");
                    setOrderSuccess(false);
                  }}
                />

                <button
                  className="detail-buy-button"
                  onClick={handlePlaceOrder}
                  disabled={orderLoading}
                >
                  {orderLoading ? "PROCESSING..." : "BUY NOW"}
                  {!orderLoading && (
                    <i className="fa-solid fa-arrow-right"></i>
                  )}
                </button>

                {orderMessage && (
                  <div
                    className={
                      orderSuccess
                        ? "detail-order-message success"
                        : "detail-order-message error"
                    }
                    role="status"
                  >
                    {orderMessage}
                  </div>
                )}

                {orderSuccess && (
                  <button
                    className="detail-transactions-button"
                    onClick={() => {
                      window.location.href = "/customer/transactions";
                    }}
                  >
                    VIEW MY TRANSACTIONS
                  </button>
                )}
              </div>

              <div className="detail-assurance">
                <i className="fa-solid fa-shield-halved"></i>
                Your order request will be securely submitted to Goldcraft.
              </div>

            </div>
          </div>
        </div>

      ) : (
        /* PRODUCTS LIST PAGE */
        <>
          <div className="products-banner">
            <div>
              <span>✦ GOLDCRAFT EXCLUSIVE COLLECTION</span>
              <h1>Discover Timeless Elegance</h1>
              <p>
                Explore our beautiful gold jewellery collection,
                designed to make every moment special.
              </p>
            </div>

            <div className="products-banner-icon">
              <i className="fa-solid fa-gem"></i>
            </div>
          </div>

          <div className="products-heading">
            <div>
              <span>HANDPICKED FOR YOU</span>
              <h2>Our Jewellery Collection</h2>
            </div>

            <div className="products-count">
              {filteredProducts.length} Products
            </div>
          </div>

          <div className="product-filters">
            {categories.map((category) => (
              <button
                key={category}
                className={selectedCategory === category ? "selected" : ""}
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="products-grid">
            {filteredProducts.map((product) => (
              <div
                className="product-card"
                key={product.id}
                onClick={() => openProduct(product)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    openProduct(product);
                  }
                }}
              >
                <div className="product-image">
                  <img
                    src={product.image}
                    alt={product.name}
                    loading="lazy"
                  />

                  <span className="product-category">
                    {product.category}
                  </span>

                  <span className="product-number">
                    ✦ {String(product.id).padStart(2, "0")}
                  </span>
                </div>

                <div className="product-details">
                  <h3>{product.name}</h3>

                  <div className="product-info">
                    <span>Purity</span>
                    <strong>{product.purity}</strong>
                  </div>

                  <div className="product-info">
                    <span>Weight</span>
                    <strong>{product.weight}</strong>
                  </div>

                  <div className="product-price">
                    <div>
                      <span>Price</span>
                      <strong>{product.price}</strong>
                    </div>

                    <span className="view-details">
                      View Details
                      <i className="fa-solid fa-arrow-right"></i>
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="products-note">
            <i className="fa-solid fa-circle-info"></i>
            <span>
              These are sample products and prices for demonstration.
              Actual product availability and prices may vary.
            </span>
          </div>
        </>
      )}

    </div>
  );
};

export default CustomerProducts;
