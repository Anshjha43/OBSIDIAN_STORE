import React, { useEffect, useMemo, useState } from "react";
import { useSelector } from "react-redux";
import { useProduct } from "../hooks/useProduct.jsx";
import { useAuth } from "../../auth/hook/auth.hook.jsx";
import { Link, useNavigate } from "react-router-dom";

/* ── Currency symbol helper ── */
const currencySymbols = { INR: "₹", USD: "$", EUR: "€", GBP: "£", JPY: "¥" };
const fmt = (price, currency = "INR") => {
  const sym = currencySymbols[currency] || currency;
  return `${sym}${Number(price).toLocaleString("en-IN")}`;
};

const SellerDashboard = () => {
  const { handleGetAllProducts, handleDeleteProduct } = useProduct();
  const products = useSelector((state) => state.product.SellerProduct);
  const user = useSelector((state) => state.auth.user);
  const [deletingId, setDeletingId] = useState(null);
  const { handleLogout } = useAuth();
  const navigate = useNavigate();

  const onLogout = async () => {
    await handleLogout();
    navigate("/");
  };

  const onDelete = async (id) => {
    if (deletingId) return;
    setDeletingId(id);
    await handleDeleteProduct(id);
    setDeletingId(null);
  };

  useEffect(() => {
    handleGetAllProducts();
  }, []);

  /* ── Derived stats ── */
  const stats = useMemo(() => {
    const total = products?.length || 0;
    const revenue = products?.reduce((sum, p) => sum + (Number(p.price) || 0), 0) || 0;
    const latest = products?.length
      ? [...products].sort(
          (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
        )[0]
      : null;
    return { total, revenue, latest };
  }, [products]);

  return (
    <div className="min-h-screen bg-obsidian font-sans antialiased selection:bg-champagne selection:text-obsidian">
      {/* ════════════════════════════════════════════
          TOP NAV BAR
      ════════════════════════════════════════════ */}
      <nav className="bg-obsidian/95 backdrop-blur-xl border-b border-outline-variant/20 flex justify-between items-center w-full px-8 md:px-12 h-20 fixed top-0 z-50">
        {/* Brand */}
        <Link to="/" className="font-sans text-2xl font-light tracking-logo text-ecru">
          OBSIDIAN
        </Link>

        {/* Right: user info */}
        <div className="flex items-center gap-6">
          {user && (
            <span className="hidden md:inline font-label uppercase tracking-ultra text-[10px] text-ecru-muted">
              {user.fullname}
            </span>
          )}
          <div className="w-9 h-9 bg-surface-high border border-outline-variant/30 flex items-center justify-center">
            <svg className="w-4 h-4 text-ecru-muted" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
            </svg>
          </div>
          <button
            onClick={onLogout}
            className="font-label uppercase tracking-ultra text-[10px] text-ecru-muted hover:text-error transition-colors duration-300"
          >
            SIGN OUT
          </button>
        </div>
      </nav>

      {/* ════════════════════════════════════════════
          MAIN CONTENT
      ════════════════════════════════════════════ */}
      <main className="pt-32 pb-16 px-6 md:px-12 max-w-[1440px] mx-auto">

        {/* ── Overview Stats Row ── */}
        <section id="seller-stats" className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 mb-20 lg:mb-24">
          {/* Total Products */}
          <div className="bg-charcoal border border-outline-variant/20 p-8 lg:p-10 flex flex-col justify-between h-44 lg:h-48 group transition-colors duration-300 hover:border-outline-variant/40">
            <span className="font-label uppercase tracking-ultra text-[10px] lg:text-xs text-ecru-muted group-hover:text-champagne transition-colors duration-300">
              TOTAL PRODUCTS
            </span>
            <span className="font-display text-5xl lg:text-6xl text-ecru">
              {stats.total}
            </span>
          </div>

          {/* Total Revenue */}
          <div className="bg-charcoal border border-outline-variant/20 p-8 lg:p-10 flex flex-col justify-between h-44 lg:h-48 group transition-colors duration-300 hover:border-outline-variant/40">
            <span className="font-label uppercase tracking-ultra text-[10px] lg:text-xs text-ecru-muted group-hover:text-champagne transition-colors duration-300">
              TOTAL REVENUE
            </span>
            <span className="font-display text-4xl lg:text-6xl text-ecru">
              {fmt(stats.revenue)}
            </span>
          </div>

          {/* Latest Listing */}
          <div className="bg-charcoal border border-outline-variant/20 p-8 lg:p-10 flex flex-col justify-between h-44 lg:h-48 group transition-colors duration-300 hover:border-outline-variant/40">
            <span className="font-label uppercase tracking-ultra text-[10px] lg:text-xs text-ecru-muted group-hover:text-champagne transition-colors duration-300">
              LATEST LISTING
            </span>
            <span className="font-display text-2xl lg:text-4xl text-ecru leading-tight">
              {stats.latest?.title || "—"}
            </span>
          </div>
        </section>

        {/* ── Action Bar ── */}
        <header id="seller-action-bar" className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 mb-10 lg:mb-12 border-b border-outline-variant/10 pb-6">
          <h2 className="font-display text-4xl lg:text-5xl text-ecru">
            Your Collection
          </h2>
          <Link
            to="/seller/createproduct"
            id="add-product-btn"
            className="bg-champagne text-obsidian px-6 lg:px-8 py-3 lg:py-4 font-label font-bold uppercase tracking-ultra text-[10px] lg:text-xs hover:bg-champagne-light active:bg-champagne-dim transition-all duration-300 inline-block"
          >
            + ADD NEW PRODUCT
          </Link>
        </header>

        {/* ── Product Grid ── */}
        {products && products.length > 0 ? (
          <section id="product-grid" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 lg:gap-x-12 gap-y-12 lg:gap-y-16">
            {products.map((product) => (
              <div key={product._id} className="group cursor-pointer">
                {/* Image — clickable to product details */}
                <Link to={`/seller/product/${product._id}`}>
                  <div className="relative overflow-hidden aspect-[4/5] mb-6 bg-charcoal">
                    {product.images && product.images.length > 0 ? (
                      <img
                        src={product.images[0].url}
                        alt={product.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-all duration-700 ease-in-out"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <svg className="w-12 h-12 text-outline-variant/30" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909M3.75 21h16.5A2.25 2.25 0 0022.5 18.75V5.25A2.25 2.25 0 0020.25 3H3.75A2.25 2.25 0 001.5 5.25v13.5A2.25 2.25 0 003.75 21z" />
                        </svg>
                      </div>
                    )}
                    {/* Variant count badge */}
                    {product.Varient && product.Varient.length > 0 && (
                      <div className="absolute top-3 right-3 bg-obsidian/80 backdrop-blur-sm border border-outline-variant/30 px-3 py-1.5">
                        <span className="font-label uppercase tracking-ultra text-[9px] text-champagne">
                          {product.Varient.length} {product.Varient.length === 1 ? "VARIANT" : "VARIANTS"}
                        </span>
                      </div>
                    )}
                  </div>
                </Link>

                {/* Details */}
                <div className="border-l border-transparent group-hover:border-champagne pl-4 transition-all duration-500">
                  <div className="flex justify-between items-start mb-2">
                    <Link to={`/seller/product/${product._id}`}>
                      <h3 className="font-display text-xl lg:text-2xl text-ecru hover:text-champagne transition-colors duration-300">
                        {product.title}
                      </h3>
                    </Link>
                    <span className="font-label text-champagne text-sm tracking-widest shrink-0 ml-4">
                      {fmt(product.price, product.currency)}
                    </span>
                  </div>
                  <p className="font-body text-ecru-muted text-sm leading-relaxed line-clamp-2 mb-4">
                    {product.description}
                  </p>
                  {/* Actions — visible on hover */}
                  <div className="flex gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <Link
                      to={`/seller/product/${product._id}`}
                      className="text-[10px] font-label uppercase tracking-ultra text-champagne underline underline-offset-4 transition-colors duration-300 hover:text-champagne-light"
                    >
                      Manage Variants
                    </Link>
                    <button
                      onClick={() => onDelete(product._id)}
                      disabled={deletingId === product._id}
                      className="text-[10px] font-label uppercase tracking-ultra text-ecru-muted hover:text-error underline underline-offset-4 transition-colors duration-300 disabled:opacity-40 disabled:cursor-not-allowed"
                    >
                      {deletingId === product._id ? "Removing…" : "Remove"}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </section>
        ) : (
          /* ── Empty State ── */
          <section id="empty-state" className="flex flex-col items-center justify-center py-24 lg:py-32">
            <div className="w-20 h-20 border border-outline-variant/20 flex items-center justify-center mb-8">
              <svg className="w-8 h-8 text-outline-variant/40" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1">
                <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 7.5l-.625 10.632a2.25 2.25 0 01-2.247 2.118H6.622a2.25 2.25 0 01-2.247-2.118L3.75 7.5M10 11.25h4M3.375 7.5h17.25c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125z" />
              </svg>
            </div>
            <h3 className="font-display text-3xl text-ecru mb-3">
              No products yet
            </h3>
            <p className="font-body text-ecru-muted text-sm tracking-wide mb-8 text-center max-w-sm">
              Your collection is empty. Start by adding your first product to
              showcase your craft.
            </p>
            <Link
              to="/seller/createproduct"
              className="bg-champagne text-obsidian px-8 py-3.5 font-label font-bold uppercase tracking-ultra text-xs hover:bg-champagne-light active:bg-champagne-dim transition-all duration-300"
            >
              + ADD FIRST PRODUCT
            </Link>
          </section>
        )}
      </main>

      {/* ════════════════════════════════════════════
          FOOTER
      ════════════════════════════════════════════ */}
      <footer className="border-t border-outline-variant/10 py-10 lg:py-12 flex flex-col items-center gap-6">
        <span className="font-sans text-ecru text-lg tracking-logo">
          OBSIDIAN
        </span>
        <div className="flex gap-8 lg:gap-12">
          <a href="#" className="font-label uppercase tracking-ultra text-[10px] text-ecru-muted hover:text-champagne transition-colors duration-300">
            Privacy
          </a>
          <a href="#" className="font-label uppercase tracking-ultra text-[10px] text-ecru-muted hover:text-champagne transition-colors duration-300">
            Terms
          </a>
          <a href="#" className="font-label uppercase tracking-ultra text-[10px] text-ecru-muted hover:text-champagne transition-colors duration-300">
            Contact
          </a>
        </div>
        <p className="font-label uppercase tracking-ultra text-[10px] text-ecru-muted">
          © 2026 OBSIDIAN. ALL RIGHTS RESERVED.
        </p>
      </footer>
    </div>
  );
};

export default SellerDashboard;
