import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { useProduct } from "../hooks/useProduct";
import { Link, useNavigate } from "react-router-dom";
import ProductDetails from "./ProductDetails.jsx";
import { useAuth } from "../../auth/hook/auth.hook.jsx";

/* ── Currency symbol helper ── */
const currencySymbols = { INR: "₹", USD: "$", EUR: "€", GBP: "£", JPY: "¥" };
const fmt = (price, currency = "INR") => {
  const sym = currencySymbols[currency] || currency;
  return `${sym}${Number(price).toLocaleString("en-IN")}`;
};

const Home = () => {
  const allproducts = useSelector((state) => state.product.allProducts);
  const user = useSelector((state) => state.auth.user);
  const cartItems = useSelector((state) => state.cart.items) || [];
  const cartCount = cartItems.reduce(
    (acc, item) => acc + (item.quentity || 0),
    0,
  );
  const { handleAllProducts } = useProduct();
  const { handleLogout } = useAuth();
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);

  const onLogout = async () => {
    await handleLogout();
    navigate("/");
  };

  useEffect(() => {
    handleAllProducts();
  }, []);

  /* ── Sticky nav shrink on scroll ── */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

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
        {/* Brand */}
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
            className="font-label uppercase tracking-ultra text-[10px] text-champagne border-b border-champagne pb-1 transition-colors duration-300"
          >
            COLLECTIONS
          </Link>
          <a
            href="#brand-statement"
            className="font-label uppercase tracking-ultra text-[10px] text-ecru-muted hover:text-champagne-light transition-colors duration-300"
          >
            ABOUT
          </a>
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
              <Link
                to="/cart"
                className="w-9 h-9 bg-surface-high border border-outline-variant/30 flex items-center justify-center relative hover:border-champagne/55 hover:text-champagne transition-all duration-300 group"
              >
                <svg
                  className="w-4 h-4 text-ecru-muted group-hover:text-champagne transition-colors duration-300"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="1.5"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007zM8.625 10.5a.375.375 0 11-.75 0 .375.375 0 01.75 0zm7.5 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z"
                  />
                </svg>
                {cartCount > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-champagne text-obsidian rounded-full flex items-center justify-center text-[9px] font-bold">
                    {cartCount}
                  </span>
                )}
              </Link>
              <div className="w-9 h-9 bg-surface-high border border-outline-variant/30 flex items-center justify-center">
                <svg
                  className="w-4 h-4 text-ecru-muted"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="1.5"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z"
                  />
                </svg>
              </div>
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

      <main>
        {/* ════════════════════════════════════════════
            HERO SECTION
        ════════════════════════════════════════════ */}
        <section className="h-[80vh] w-full flex flex-col items-center justify-center bg-obsidian px-6 text-center">
          <h1 className="font-serif text-[18vw] md:text-[140px] leading-none text-ecru mb-6 select-none">
            OBSIDIAN
          </h1>
          <div className="w-16 h-px bg-outline-variant/30 mb-6" />
          <p className="font-label uppercase tracking-logo text-xs md:text-sm text-ecru-muted max-w-xs">
            Curated luxury, crafted for the discerning
          </p>
        </section>

        {/* ── Section Divider ── */}
        <div className="py-16 lg:py-20 px-8 flex items-center justify-center gap-8 overflow-hidden">
          <div className="h-px w-full bg-outline-variant/20" />
          <span className="whitespace-nowrap font-label uppercase tracking-logo text-[10px] text-ecru-muted px-4">
            THE COLLECTION
          </span>
          <div className="h-px w-full bg-outline-variant/20" />
        </div>

        {/* ════════════════════════════════════════════
            PRODUCT GRID
        ════════════════════════════════════════════ */}
        {allproducts && allproducts.length > 0 ? (
          <section
            id="product-grid"
            className="max-w-[1440px] mx-auto px-6 md:px-8 mb-24 lg:mb-32"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 lg:gap-x-12 gap-y-12 lg:gap-y-16">
              {allproducts.map((product) => (
                <Link
                  to={`/product/${product._id}`}
                  key={product._id}
                  className="group relative flex flex-col cursor-pointer"
                >
                  {/* Image */}
                  <div className="aspect-[4/5] overflow-hidden bg-charcoal relative">
                    {product.images && product.images.length > 0 ? (
                      <img
                        src={product.images[0].url}
                        alt={product.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-all duration-700 ease-in-out"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <svg
                          className="w-12 h-12 text-outline-variant/30"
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
                    {/* Champagne accent border on hover */}
                    <div className="absolute left-0 top-0 bottom-0 w-[2px] bg-champagne origin-bottom scale-y-0 group-hover:scale-y-100 transition-transform duration-500" />
                  </div>

                  {/* Details */}
                  <div className="mt-6">
                    <h3 className="font-serif text-xl lg:text-2xl text-ecru mb-2">
                      {product.title}
                    </h3>
                    <p className="font-body text-ecru-muted text-sm line-clamp-2 mb-3 leading-relaxed">
                      {product.description}
                    </p>
                    <span className="font-label text-champagne tracking-widest text-sm">
                      {fmt(product.price, product.currency)}
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        ) : (
          /* ── Empty State ── */
          <section className="flex flex-col items-center justify-center py-24 lg:py-32 px-6">
            <div className="w-20 h-20 border border-outline-variant/20 flex items-center justify-center mb-8">
              <svg
                className="w-8 h-8 text-outline-variant/40"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="1"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007zM8.625 10.5a.375.375 0 11-.75 0 .375.375 0 01.75 0zm7.5 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z"
                />
              </svg>
            </div>
            <h3 className="font-serif text-3xl text-ecru mb-3">
              The collection awaits
            </h3>
            <p className="font-body text-ecru-muted text-sm tracking-wide text-center max-w-sm">
              Our curated selection is being prepared. Check back soon for
              exclusive pieces.
            </p>
          </section>
        )}

        {/* ════════════════════════════════════════════
            BRAND STATEMENT
        ════════════════════════════════════════════ */}
        <section
          id="brand-statement"
          className="bg-charcoal py-20 lg:py-24 px-6 md:px-8 text-center border-y border-outline-variant/10"
        >
          <div className="max-w-4xl mx-auto">
            <blockquote className="font-serif text-2xl md:text-4xl lg:text-5xl italic text-ecru mb-8 leading-tight">
              "Where silence speaks louder than trends."
            </blockquote>
            <p className="font-label uppercase tracking-logo text-[10px] text-champagne">
              An Ethos of Restraint
            </p>
          </div>
        </section>
      </main>

      {/* ════════════════════════════════════════════
          FOOTER
      ════════════════════════════════════════════ */}
      <footer className="bg-obsidian py-10 lg:py-12 px-6 md:px-8 border-t border-outline-variant/20">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 max-w-[1440px] mx-auto">
          {/* Brand + Copyright */}
          <div className="flex flex-col items-center md:items-start gap-2">
            <span className="font-sans text-lg tracking-logo text-ecru">
              OBSIDIAN
            </span>
            <p className="font-label uppercase tracking-ultra text-[10px] text-ecru-muted">
              © 2026 OBSIDIAN. ALL RIGHTS RESERVED.
            </p>
          </div>

          {/* Links */}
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

export default Home;
