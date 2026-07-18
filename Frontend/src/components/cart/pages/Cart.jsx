import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { useCart } from "../hooks/useCart.jsx";
import { useAuth } from "../../auth/hook/auth.hook.jsx";

/* ── Currency symbol helper ── */
const currencySymbols = { INR: "₹", USD: "$", EUR: "€", GBP: "£", JPY: "¥" };
const fmt = (price, currency = "INR") => {
  const sym = currencySymbols[currency] || currency;
  return `${sym}${Number(price).toLocaleString("en-IN")}`;
};

const Cart = () => {
  const navigate = useNavigate();
  const {
    handleGetCart,
    handleRemoveFromCart,
    handleUpdateQuantity,
    handlemakePayment,
    handleSavePaymentdetails,
  } = useCart();
  const { handleLogout } = useAuth();
  const total = useSelector((state) => state.cart.Total);
  const currency = useSelector((state) => state.cart.currency);
  const items = useSelector((state) => state.cart.items);
  const loading = useSelector((state) => state.cart.loading);
  const user = useSelector((state) => state.auth.user);
  const [scrolled, setScrolled] = useState(false);
  const [removingId, setRemovingId] = useState(null);

  useEffect(() => {
    handleGetCart();
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const onLogout = async () => {
    await handleLogout();
    navigate("/");
  };

  const onRemove = async (itemId) => {
    setRemovingId(itemId);
    setTimeout(async () => {
      await handleRemoveFromCart(itemId);
      setRemovingId(null);
    }, 300);
  };

  const onQuantityChange = async (itemId, newQty) => {
    if (newQty < 1) return;
    await handleUpdateQuantity(itemId, newQty);
  };

  const handlePayment = async () => {
    try {
      const response = await handlemakePayment();
      console.log("payment response", response);

      if (!response?.success) {
        console.error("Payment creation failed");
        return;
      }

      const payment = response.payment;

      const options = {
        key: "rzp_test_T3YM5XbNnauRyG",
        amount: payment.price * 100, // Amount in paise
        currency: "INR",
        name: "Obsidian",
        description: "Payment for your order",
        order_id: payment.razorpay.orderId,
        handler: async (response) => {
          console.log(response);
          await handleSavePaymentdetails({
            razorpayOrderId: response.razorpay_order_id,
            razorpayPaymentId: response.razorpay_payment_id,
            razorpaySignature: response.razorpay_signature,
          });
        },
        prefill: {
          name: user?.fullname,
          email: user?.email,
          contact: user?.phone,
        },
        theme: {
          color: "#F37254",
        },
      };

      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (err) {
      console.error("Payment error:", err);
    }
  };

  /* ── Compute totals ── */
  const subtotal = total;

  /* ── Loading skeleton ── */
  if (loading) {
    return (
      <div className="min-h-screen bg-obsidian font-sans antialiased selection:bg-champagne selection:text-obsidian">
        <nav className="fixed top-0 w-full z-50 bg-obsidian/80 backdrop-blur-xl border-b border-outline-variant/20 flex justify-between items-center px-8 md:px-12 py-6">
          <Link
            to="/"
            className="font-sans text-2xl font-light tracking-logo text-ecru"
          >
            OBSIDIAN
          </Link>
        </nav>
        <main className="pt-32 pb-20 max-w-[1200px] mx-auto px-8">
          <div className="h-8 w-48 bg-surface-high animate-pulse mb-12" />
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-16">
            <div className="lg:col-span-3 space-y-8">
              {[1, 2].map((i) => (
                <div key={i} className="flex gap-6">
                  <div className="w-28 h-36 bg-surface-high animate-pulse shrink-0" />
                  <div className="flex-1 space-y-3">
                    <div className="h-4 w-48 bg-surface-high animate-pulse" />
                    <div className="h-3 w-32 bg-surface animate-pulse" />
                    <div className="h-3 w-20 bg-surface animate-pulse" />
                  </div>
                </div>
              ))}
            </div>
            <div className="lg:col-span-2">
              <div className="bg-charcoal p-8 space-y-4">
                <div className="h-4 w-32 bg-surface-high animate-pulse" />
                <div className="h-4 w-full bg-surface animate-pulse" />
                <div className="h-4 w-full bg-surface animate-pulse" />
                <div className="h-12 w-full bg-surface-high animate-pulse mt-6" />
              </div>
            </div>
          </div>
        </main>
      </div>
    );
  }

  /* ── Empty cart state ── */
  if (!items || items.length === 0) {
    return (
      <div className="min-h-screen bg-obsidian font-sans antialiased selection:bg-champagne selection:text-obsidian flex flex-col">
        {/* Nav */}
        <nav className="fixed top-0 w-full z-50 bg-obsidian/80 backdrop-blur-xl border-b border-outline-variant/20 flex justify-between items-center px-8 md:px-12 py-6">
          <Link
            to="/"
            className="font-sans text-2xl font-light tracking-logo text-ecru"
          >
            OBSIDIAN
          </Link>
          <div className="flex items-center gap-6">
            {user ? (
              <>
                <span className="hidden lg:inline font-label uppercase tracking-ultra text-[10px] text-ecru-muted">
                  {user.fullname}
                </span>
                <button
                  onClick={onLogout}
                  className="font-label uppercase tracking-ultra text-[10px] text-ecru-muted hover:text-error transition-colors duration-300"
                >
                  SIGN OUT
                </button>
              </>
            ) : (
              <Link
                to="/login"
                className="font-label uppercase tracking-ultra text-[10px] px-5 py-2 border border-champagne text-champagne hover:bg-champagne hover:text-obsidian transition-all duration-300"
              >
                SIGN IN
              </Link>
            )}
          </div>
        </nav>

        {/* Empty state content */}
        <main className="flex-1 flex flex-col items-center justify-center pt-20 px-8">
          {/* Minimal bag icon */}
          <svg
            className="w-20 h-20 text-outline-variant/40 mb-10"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth="0.75"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007zM8.625 10.5a.375.375 0 11-.75 0 .375.375 0 01.75 0zm7.5 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z"
            />
          </svg>

          <h1 className="font-serif text-3xl lg:text-4xl text-ecru mb-4">
            Your Bag is Empty
          </h1>
          <p className="text-ecru-muted text-sm font-body mb-10 text-center max-w-sm">
            Explore our collection and discover pieces crafted for the
            discerning.
          </p>

          <Link
            to="/"
            className="bg-champagne text-obsidian px-12 py-4 text-[12px] font-bold uppercase tracking-[0.2em] hover:bg-champagne-light active:scale-[0.98] transition-all duration-300"
          >
            CONTINUE SHOPPING
          </Link>
        </main>
      </div>
    );
  }

  /* ── Cart with items ── */
  return (
    <div className="min-h-screen bg-obsidian font-sans antialiased selection:bg-champagne selection:text-obsidian">
      {/* ════════════════════════════════════════════
          NAVBAR
      ════════════════════════════════════════════ */}
      <nav
        className={`fixed top-0 w-full z-50 bg-obsidian/80 backdrop-blur-xl border-b border-outline-variant/20 flex justify-between items-center px-8 md:px-12 transition-all duration-500 ${
          scrolled ? "py-4" : "py-6"
        }`}
      >
        <Link
          to="/"
          className="font-sans text-2xl font-light tracking-logo text-ecru"
        >
          OBSIDIAN
        </Link>

        {/* Center nav links */}
        <div className="hidden md:flex items-center gap-10">
          <Link
            to="/"
            className="font-label uppercase tracking-ultra text-[10px] text-ecru-muted hover:text-champagne-light transition-colors duration-300"
          >
            COLLECTIONS
          </Link>
        </div>

        {/* Right: user actions */}
        <div className="flex items-center gap-6">
          {user ? (
            <>
              <span className="hidden lg:inline font-label uppercase tracking-ultra text-[10px] text-ecru-muted">
                {user.fullname}
              </span>
              {user.role === "seller" && (
                <Link
                  to="/seller/dashboard"
                  className="font-label uppercase tracking-ultra text-[10px] text-champagne border-b border-champagne/30 pb-0.5 hover:text-champagne-light transition-colors duration-300"
                >
                  DASHBOARD
                </Link>
              )}
              <button
                onClick={onLogout}
                className="font-label uppercase tracking-ultra text-[10px] text-ecru-muted hover:text-error transition-colors duration-300"
              >
                SIGN OUT
              </button>
            </>
          ) : (
            <Link
              to="/login"
              className="font-label uppercase tracking-ultra text-[10px] px-5 py-2 border border-champagne text-champagne hover:bg-champagne hover:text-obsidian transition-all duration-300"
            >
              SIGN IN
            </Link>
          )}
        </div>
      </nav>

      {/* ════════════════════════════════════════════
          MAIN CONTENT
      ════════════════════════════════════════════ */}
      <main className="pt-32 pb-24 max-w-[1200px] mx-auto px-6 md:px-8 lg:px-12">
        {/* Page heading */}
        <div className="mb-12 lg:mb-16">
          <h1 className="font-serif text-4xl lg:text-5xl text-ecru mb-3">
            Your Bag
          </h1>
          <p className="text-ecru-muted text-[10px] uppercase tracking-[0.2em] font-semibold">
            {items.length} {items.length === 1 ? "ITEM" : "ITEMS"}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-10 gap-12 lg:gap-20">
          {/* ── Left: Cart Items ── */}
          <div className="lg:col-span-6">
            <div className="border-t border-outline-variant/20">
              {items.map((item) => {
                const product = item.product;
                const variant = product?.Varient;
                const image =
                  variant?.images?.[0]?.url || product?.images?.[0]?.url || "";
                const attrs =
                  variant?.attributes instanceof Map
                    ? Object.fromEntries(variant.attributes)
                    : variant?.attributes || {};
                const attrEntries = Object.entries(attrs);
                const isRemoving = removingId === item._id;

                console.log("product", product);
                console.log("variant", variant);

                return (
                  <div
                    key={item._id}
                    className={`border-b border-outline-variant/20 py-8 transition-all duration-300 ${
                      isRemoving
                        ? "opacity-0 translate-x-[-20px]"
                        : "opacity-100 translate-x-0"
                    }`}
                  >
                    <div className="flex gap-6">
                      {/* Thumbnail */}
                      <Link
                        to={`/product/${product._id}`}
                        className="shrink-0 w-24 h-32 lg:w-28 lg:h-36 bg-charcoal overflow-hidden group"
                      >
                        {image ? (
                          <img
                            src={image}
                            alt={product.title}
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center">
                            <svg
                              className="w-8 h-8 text-outline-variant/30"
                              fill="none"
                              viewBox="0 0 24 24"
                              stroke="currentColor"
                              strokeWidth="1"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909M3.75 21h16.5A2.25 2.25 0 0022.5 18.75V5.25A2.25 2.25 0 0020.25 3H3.75A2.25 2.25 0 001.5 5.25v13.5A2.25 2.25 0 003.75 21z"
                              />
                            </svg>
                          </div>
                        )}
                      </Link>

                      {/* Info */}
                      <div className="flex-1 flex flex-col justify-between min-w-0">
                        <div>
                          {/* Title */}
                          <Link
                            to={`/product/${product._id}`}
                            className="font-sans text-sm lg:text-base text-ecru hover:text-champagne transition-colors duration-300 block mb-2"
                          >
                            {product.title}
                          </Link>

                          {/* Variant attributes */}
                          {attrEntries.length > 0 && (
                            <div className="flex flex-wrap gap-x-4 gap-y-1 mb-3">
                              {attrEntries.map(([key, value]) => (
                                <span
                                  key={key}
                                  className="text-[10px] text-ecru-muted uppercase tracking-[0.15em]"
                                >
                                  {key}: {value}
                                </span>
                              ))}
                            </div>
                          )}

                          {/* Price */}
                          <p className="text-champagne font-label text-sm tracking-widest">
                            {fmt(item.price, product.currency)}
                          </p>
                        </div>

                        {/* Bottom: Quantity + Remove */}
                        <div className="flex items-center justify-between mt-4">
                          {/* Quantity controls */}
                          <div className="flex items-center">
                            <button
                              onClick={() =>
                                onQuantityChange(item._id, item.quentity - 1)
                              }
                              disabled={item.quentity <= 1}
                              className={`w-9 h-9 border border-outline-variant/30 flex items-center justify-center text-ecru transition-all duration-300 ${
                                item.quentity <= 1
                                  ? "opacity-30 cursor-not-allowed"
                                  : "hover:border-champagne/50"
                              }`}
                            >
                              <svg
                                className="w-3 h-3"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                                strokeWidth="2"
                              >
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  d="M19.5 12h-15"
                                />
                              </svg>
                            </button>

                            <span className="w-12 h-9 flex items-center justify-center text-ecru text-sm font-label border-t border-b border-outline-variant/30">
                              {item.quentity}
                            </span>

                            <button
                              onClick={() =>
                                onQuantityChange(item._id, item.quentity + 1)
                              }
                              disabled={
                                variant?.stock && item.quentity >= variant.stock
                              }
                              className={`w-9 h-9 border border-outline-variant/30 flex items-center justify-center text-ecru transition-all duration-300 ${
                                variant?.stock && item.quentity >= variant.stock
                                  ? "opacity-30 cursor-not-allowed"
                                  : "hover:border-champagne/50"
                              }`}
                            >
                              <svg
                                className="w-3 h-3"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                                strokeWidth="2"
                              >
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  d="M12 4.5v15m7.5-7.5h-15"
                                />
                              </svg>
                            </button>
                          </div>

                          {/* Remove button */}
                          <button
                            onClick={() => onRemove(item._id)}
                            className="text-[10px] text-ecru-muted uppercase tracking-[0.15em] hover:text-error transition-colors duration-300 flex items-center gap-1.5"
                          >
                            <svg
                              className="w-3.5 h-3.5"
                              fill="none"
                              viewBox="0 0 24 24"
                              stroke="currentColor"
                              strokeWidth="1.5"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M6 18L18 6M6 6l12 12"
                              />
                            </svg>
                            REMOVE
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Continue shopping link */}
            <div className="mt-8">
              <Link
                to="/"
                className="inline-flex items-center gap-2 text-[10px] text-ecru-muted uppercase tracking-[0.15em] hover:text-champagne transition-colors duration-300 group"
              >
                <svg
                  className="w-4 h-4 transition-transform duration-300 group-hover:-translate-x-1"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="1.5"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18"
                  />
                </svg>
                CONTINUE SHOPPING
              </Link>
            </div>
          </div>

          {/* ── Right: Order Summary ── */}
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-32">
              <div className="bg-charcoal border border-outline-variant/20 p-8 lg:p-10">
                {/* Heading */}
                <h2 className="text-[10px] text-ecru uppercase tracking-[0.2em] font-semibold mb-8">
                  ORDER SUMMARY
                </h2>

                {/* Line items */}
                <div className="space-y-5 mb-8">
                  <div className="flex justify-between items-center">
                    <span className="text-ecru-muted text-sm font-body">
                      Subtotal
                    </span>
                    <span className="text-ecru text-sm font-label tracking-widest">
                      {fmt(subtotal, currency)}
                    </span>
                  </div>

                  <div className="flex justify-between items-center">
                    <span className="text-ecru-muted text-sm font-body">
                      Shipping
                    </span>
                    <span className="text-champagne text-[10px] uppercase tracking-[0.15em] font-semibold">
                      COMPLIMENTARY
                    </span>
                  </div>
                </div>

                {/* Divider */}
                <div className="w-full h-px bg-outline-variant/20 mb-8" />

                {/* Total */}
                <div className="flex justify-between items-center mb-10">
                  <span className="text-ecru text-sm font-body font-semibold">
                    Total
                  </span>
                  <span className="text-champagne font-label text-lg tracking-widest">
                    {fmt(subtotal, currency)}
                  </span>
                </div>

                {/* CTA */}
                <button
                  id="checkout-btn"
                  className="w-full bg-champagne text-obsidian py-5 text-[12px] font-bold uppercase tracking-[0.2em] hover:bg-champagne-light active:scale-[0.98] transition-all duration-300"
                  onClick={handlePayment}
                >
                  PROCEED TO CHECKOUT
                </button>

                {/* Secure checkout badge */}
                <div className="flex items-center justify-center gap-2 mt-6">
                  <svg
                    className="w-3.5 h-3.5 text-outline"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z"
                    />
                  </svg>
                  <span className="text-[9px] text-outline uppercase tracking-[0.15em]">
                    SECURE CHECKOUT
                  </span>
                </div>
              </div>

              {/* Policies */}
              <div className="mt-6 flex flex-wrap justify-center gap-x-6 gap-y-2">
                <span className="text-[9px] text-ecru-muted/50 uppercase tracking-[0.1em] flex items-center gap-1.5">
                  <svg
                    className="w-3 h-3"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M8.25 18.75a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 01-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h1.125c.621 0 1.129-.504 1.09-1.124a17.902 17.902 0 00-3.213-9.193 2.056 2.056 0 00-1.58-.86H14.25M16.5 18.75h-2.25m0-11.177v-.958c0-.568-.422-1.048-.987-1.106a48.554 48.554 0 00-10.026 0 1.106 1.106 0 00-.987 1.106v7.635m12-6.677v6.677m0 4.5v-4.5m0 0h-12"
                    />
                  </svg>
                  FREE SHIPPING
                </span>
                <span className="text-[9px] text-ecru-muted/50 uppercase tracking-[0.1em] flex items-center gap-1.5">
                  <svg
                    className="w-3 h-3"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182"
                    />
                  </svg>
                  14-DAY RETURNS
                </span>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* ════════════════════════════════════════════
          FOOTER
      ════════════════════════════════════════════ */}
      <footer className="bg-obsidian border-t border-outline-variant/20 py-10 lg:py-12 px-6 md:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 max-w-[1440px] mx-auto">
          <div className="flex flex-col items-center md:items-start gap-2">
            <Link to="/" className="font-sans text-lg tracking-logo text-ecru">
              OBSIDIAN
            </Link>
            <p className="font-label uppercase tracking-ultra text-[10px] text-ecru-muted">
              © 2026 OBSIDIAN. ALL RIGHTS RESERVED.
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-8 lg:gap-12">
            <a
              href="#"
              className="font-label uppercase tracking-ultra text-[10px] text-ecru-muted hover:text-champagne transition-colors duration-300"
            >
              PRIVACY
            </a>
            <a
              href="#"
              className="font-label uppercase tracking-ultra text-[10px] text-ecru-muted hover:text-champagne transition-colors duration-300"
            >
              TERMS
            </a>
            <a
              href="#"
              className="font-label uppercase tracking-ultra text-[10px] text-ecru-muted hover:text-champagne transition-colors duration-300"
            >
              CONTACT
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Cart;
