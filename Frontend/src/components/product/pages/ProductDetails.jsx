import React, { useEffect, useState, useCallback } from "react";
import { useProduct } from "../hooks/useProduct.jsx";
import { useAuth } from "../../auth/hook/auth.hook.jsx";
import { useParams, Link, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { useCart } from "../../cart/hooks/useCart.jsx";

/* ── Currency symbol helper ── */
const currencySymbols = { INR: "₹", USD: "$", EUR: "€", GBP: "£", JPY: "¥" };
const fmt = (price, currency = "INR") => {
  const sym = currencySymbols[currency] || currency;
  return `${sym}${Number(price).toLocaleString("en-IN")}`;
};

const ProductDetails = () => {
  const { id } = useParams();
  const { handleProductDetails } = useProduct();
  const { handleAdditemsToCart } = useCart();
  const { handleLogout } = useAuth();
  const navigate = useNavigate();
  const product = useSelector((state) => state.product.productDetails);
  const user = useSelector((state) => state.auth.user);
  const cartItems = useSelector((state) => state.cart.items) || [];
  const cartCount = cartItems.reduce(
    (acc, item) => acc + (item.quentity || 0),
    0,
  );

  const onLogout = async () => {
    await handleLogout();
    navigate("/");
  };

  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedVariant, setSelectedVariant] = useState(null);
  const [imageTransition, setImageTransition] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [openAccordion, setOpenAccordion] = useState("details");

  useEffect(() => {
    handleProductDetails(id);
  }, [id]);

  /* ── Reset image index and auto-select first variant when product changes ── */
  useEffect(() => {
    setSelectedImage(0);
    const variants = product?.Varient || [];
    setSelectedVariant(variants.length > 0 ? 0 : null);
  }, [product?._id]);

  /* ── Sticky nav shrink on scroll ── */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* ── Thumbnail click with fade transition ── */
  const handleThumbnailClick = useCallback(
    (index) => {
      if (index === selectedImage) return;
      setImageTransition(true);
      setTimeout(() => {
        setSelectedImage(index);
        setImageTransition(false);
      }, 250);
    },
    [selectedImage],
  );

  /* ── Toggle accordion ── */
  const toggleAccordion = (key) => {
    setOpenAccordion((prev) => (prev === key ? null : key));
  };

  /* ── Loading skeleton ── */
  if (!product) {
    return (
      <div className="min-h-screen bg-obsidian font-sans antialiased selection:bg-champagne selection:text-obsidian">
        {/* Nav skeleton */}
        <nav className="fixed top-0 w-full z-50 bg-obsidian/80 backdrop-blur-xl border-b border-outline-variant/20 flex justify-between items-center px-8 md:px-12 h-20">
          <Link
            to="/"
            className="font-sans text-2xl font-light tracking-logo text-ecru"
          >
            OBSIDIAN
          </Link>
        </nav>

        <main className="pt-32">
          <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-10 gap-0">
            {/* Image skeleton */}
            <div className="lg:col-span-5 bg-charcoal">
              <div className="aspect-[3/4] animate-pulse bg-surface" />
              <div className="grid grid-cols-4 gap-px">
                {[...Array(4)].map((_, i) => (
                  <div
                    key={i}
                    className="aspect-square animate-pulse bg-surface-high"
                  />
                ))}
              </div>
            </div>
            {/* Info skeleton */}
            <div className="lg:col-span-5 px-8 lg:px-20 py-16 space-y-6">
              <div className="h-3 w-32 animate-pulse bg-surface-high" />
              <div className="h-12 w-3/4 animate-pulse bg-surface-high" />
              <div className="h-6 w-20 animate-pulse bg-surface-high" />
              <div className="h-px w-full bg-outline-variant/20" />
              <div className="space-y-3">
                <div className="h-4 w-full animate-pulse bg-surface-high" />
                <div className="h-4 w-5/6 animate-pulse bg-surface-high" />
                <div className="h-4 w-2/3 animate-pulse bg-surface-high" />
              </div>
            </div>
          </div>
        </main>
      </div>
    );
  }

  const variants = product.Varient || [];
  const activeVariant =
    selectedVariant !== null ? variants[selectedVariant] : null;

  /* ── When a variant is selected, show its images; otherwise show product images ── */
  const images =
    activeVariant?.images?.length > 0
      ? activeVariant.images
      : product.images || [];
  const mainImage = images[selectedImage]?.url;

  /* ── Displayed price changes based on selected variant ── */
  const displayPrice = activeVariant
    ? fmt(activeVariant.price?.amount, product.currency)
    : fmt(product.price, product.currency);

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
            className="font-label uppercase tracking-ultra text-[10px] text-ecru-muted hover:text-champagne-light transition-colors duration-300"
          >
            COLLECTIONS
          </Link>
          <a
            href="#"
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

      {/* ════════════════════════════════════════════
          PRODUCT HERO — SPLIT LAYOUT
      ════════════════════════════════════════════ */}
      <main className="pt-24 md:pt-32">
        <section
          id="product-hero"
          className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-10 gap-0"
        >
          {/* ── Left: Image Gallery ── */}
          <div className="lg:col-span-5 bg-charcoal">
            <div className="flex flex-row">
              {/* Vertical Thumbnails */}
              {images.length > 1 && (
                <div className="hidden lg:flex flex-col gap-2 p-3 overflow-y-auto max-h-[80vh]">
                  {images.map((img, index) => (
                    <div
                      key={index}
                      onClick={() => handleThumbnailClick(index)}
                      className={`w-16 h-16 shrink-0 relative cursor-pointer border-2 transition-all duration-500 overflow-hidden ${
                        selectedImage === index
                          ? "border-champagne"
                          : "border-transparent hover:border-champagne/40"
                      }`}
                    >
                      <img
                        src={img.url}
                        alt={`${product.title} view ${index + 1}`}
                        className="w-full h-full object-cover transition-all duration-500"
                      />
                    </div>
                  ))}
                </div>
              )}

              {/* Main Image */}
              <div className="relative flex-1 aspect-[4/5] bg-charcoal group/img">
                {mainImage ? (
                  <img
                    src={mainImage}
                    alt={product.title}
                    className={`w-full h-full object-contain transition-opacity duration-300 ease-in-out ${
                      imageTransition ? "opacity-0" : "opacity-100"
                    }`}
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <svg
                      className="w-16 h-16 text-outline-variant/30"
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

                {/* Prev / Next Arrows */}
                {images.length > 1 && (
                  <>
                    <button
                      onClick={() =>
                        handleThumbnailClick(
                          selectedImage === 0
                            ? images.length - 1
                            : selectedImage - 1,
                        )
                      }
                      className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-obsidian/60 border border-outline-variant/30 flex items-center justify-center text-ecru hover:bg-obsidian/80 hover:border-champagne/50 transition-all duration-300 opacity-0 group-hover/img:opacity-100"
                    >
                      <svg
                        className="w-5 h-5"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth="1.5"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M15.75 19.5L8.25 12l7.5-7.5"
                        />
                      </svg>
                    </button>
                    <button
                      onClick={() =>
                        handleThumbnailClick(
                          selectedImage === images.length - 1
                            ? 0
                            : selectedImage + 1,
                        )
                      }
                      className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-obsidian/60 border border-outline-variant/30 flex items-center justify-center text-ecru hover:bg-obsidian/80 hover:border-champagne/50 transition-all duration-300 opacity-0 group-hover/img:opacity-100"
                    >
                      <svg
                        className="w-5 h-5"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth="1.5"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M8.25 4.5l7.5 7.5-7.5 7.5"
                        />
                      </svg>
                    </button>
                  </>
                )}
              </div>
            </div>

            {/* Mobile Thumbnails — horizontal row below image */}
            {images.length > 1 && (
              <div className="flex lg:hidden gap-2 p-3 overflow-x-auto bg-charcoal border-t border-outline-variant/20">
                {images.map((img, index) => (
                  <div
                    key={index}
                    onClick={() => handleThumbnailClick(index)}
                    className={`w-14 h-14 shrink-0 relative cursor-pointer border-2 transition-all duration-500 overflow-hidden ${
                      selectedImage === index
                        ? "border-champagne"
                        : "border-transparent hover:border-champagne/40"
                    }`}
                  >
                    <img
                      src={img.url}
                      alt={`${product.title} view ${index + 1}`}
                      className="w-full h-full object-cover transition-all duration-500"
                    />
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* ── Right: Product Info ── */}
          <div className="lg:col-span-5 px-8 lg:px-20 py-12 lg:py-16 bg-obsidian flex flex-col justify-center lg:overflow-y-auto">
            {/* Collection label */}
            <div className="mb-3">
              <span className="text-champagne text-[10px] uppercase tracking-[0.3em] font-semibold">
                THE COLLECTION
              </span>
            </div>

            {/* Title */}
            <h1 className="font-serif text-4xl lg:text-5xl text-ecru leading-tight mb-5">
              {product.title}
            </h1>

            {/* Price */}
            <p className="text-champagne font-label text-xl tracking-widest mb-10">
              {displayPrice}
            </p>

            {/* Divider */}
            <div className="w-full h-px bg-outline-variant/20 mb-10" />

            {/* Description */}
            <p className="text-ecru-muted font-body text-sm leading-relaxed mb-10">
              {product.description}
            </p>

            {/* Divider */}
            <div className="w-full h-px bg-outline-variant/20 mb-10" />

            {/* ── Variant Selector ── */}
            {variants.length > 0 && (
              <div className="mb-12">
                <div className="flex justify-between items-end mb-5">
                  <span className="text-ecru text-[10px] uppercase tracking-[0.2em] font-semibold">
                    SELECT VARIANT
                  </span>
                  <span className="text-ecru-muted text-[10px] uppercase tracking-[0.1em]">
                    {variants.length}{" "}
                    {variants.length === 1 ? "option" : "options"}
                  </span>
                </div>

                <div className="space-y-3">
                  {variants.map((variant, index) => {
                    const attrs =
                      variant.attributes instanceof Map
                        ? Object.fromEntries(variant.attributes)
                        : variant.attributes || {};
                    const attrEntries = Object.entries(attrs);
                    const isSelected = selectedVariant === index;
                    const inStock = variant.stock > 0;

                    return (
                      <button
                        key={variant._id || index}
                        onClick={() => {
                          setSelectedVariant(isSelected ? null : index);
                          setSelectedImage(0);
                        }}
                        disabled={!inStock}
                        className={`w-full border text-left p-4 transition-all duration-300 group/var ${
                          isSelected
                            ? "border-champagne bg-champagne/5"
                            : inStock
                              ? "border-outline-variant/30 hover:border-champagne/50"
                              : "border-outline-variant/20 opacity-50 cursor-not-allowed"
                        }`}
                      >
                        <div className="flex items-center justify-between gap-4">
                          {/* Left: variant thumbnail + attributes */}
                          <div className="flex items-center gap-4 min-w-0">
                            {/* Tiny thumbnail */}
                            {variant.images && variant.images.length > 0 && (
                              <div className="w-12 h-12 shrink-0 bg-charcoal overflow-hidden border border-outline-variant/20">
                                <img
                                  src={variant.images[0].url}
                                  alt={`Variant ${index + 1}`}
                                  className="w-full h-full object-cover"
                                />
                              </div>
                            )}
                            {/* Attributes */}
                            <div className="min-w-0">
                              <div className="flex flex-wrap gap-x-4 gap-y-1">
                                {attrEntries.length > 0 ? (
                                  attrEntries.map(([key, value]) => (
                                    <span
                                      key={key}
                                      className="text-sm text-ecru"
                                    >
                                      <span className="text-ecru-muted text-[10px] uppercase tracking-widest">
                                        {key}:
                                      </span>{" "}
                                      <span className="font-medium">
                                        {value}
                                      </span>
                                    </span>
                                  ))
                                ) : (
                                  <span className="text-sm text-ecru">
                                    Variant {index + 1}
                                  </span>
                                )}
                              </div>
                              {/* Stock indicator */}
                              <span
                                className={`text-[9px] uppercase tracking-widest mt-1 block ${
                                  inStock
                                    ? "text-champagne/70"
                                    : "text-error/70"
                                }`}
                              >
                                {inStock
                                  ? `${variant.stock} in stock`
                                  : "Out of stock"}
                              </span>
                            </div>
                          </div>

                          {/* Right: price + check */}
                          <div className="flex items-center gap-3 shrink-0">
                            <span className="font-label text-champagne text-sm tracking-widest">
                              {fmt(variant.price?.amount, product.currency)}
                            </span>
                            {/* Selection indicator */}
                            <div
                              className={`w-5 h-5 border flex items-center justify-center transition-all duration-300 ${
                                isSelected
                                  ? "border-champagne bg-champagne"
                                  : "border-outline-variant/40"
                              }`}
                            >
                              {isSelected && (
                                <svg
                                  className="w-3 h-3 text-obsidian"
                                  fill="none"
                                  viewBox="0 0 24 24"
                                  stroke="currentColor"
                                  strokeWidth="3"
                                >
                                  <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M4.5 12.75l6 6 9-13.5"
                                  />
                                </svg>
                              )}
                            </div>
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* CTA Buttons */}
            <div className="flex flex-col gap-4">
              <button
                id="add-to-bag-btn"
                className="w-full bg-champagne text-obsidian py-5 text-[12px] font-bold uppercase tracking-[0.2em] hover:bg-champagne-light active:scale-[0.98] transition-all duration-300"
                onClick={() =>
                  handleAdditemsToCart({
                    productId: product._id,
                    varientId: activeVariant?._id || variants[0]?._id,
                  })
                }
              >
                ADD TO BAG
              </button>
              <button
                id="wishlist-btn"
                className="w-full border border-champagne text-champagne py-5 text-[12px] font-bold uppercase tracking-[0.2em] hover:bg-champagne/5 transition-all duration-300 flex items-center justify-center gap-2.5"
              >
                {/* Heart icon */}
                <svg
                  className="w-4 h-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="1.5"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z"
                  />
                </svg>
                WISHLIST
              </button>
            </div>

            {/* Mini feature badges */}
            <div className="mt-14 flex flex-wrap gap-x-8 gap-y-4">
              <div className="flex items-center gap-2.5 text-[10px] text-ecru-muted uppercase tracking-[0.15em]">
                <svg
                  className="w-4 h-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="1.5"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9 12.75L11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 01-1.043 3.296 3.745 3.745 0 01-3.296 1.043A3.745 3.745 0 0112 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 01-3.296-1.043 3.745 3.745 0 01-1.043-3.296A3.745 3.745 0 013 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 011.043-3.296 3.746 3.746 0 013.296-1.043A3.746 3.746 0 0112 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 013.296 1.043 3.745 3.745 0 011.043 3.296A3.745 3.745 0 0121 12z"
                  />
                </svg>
                Premium Quality
              </div>
              <div className="flex items-center gap-2.5 text-[10px] text-ecru-muted uppercase tracking-[0.15em]">
                <svg
                  className="w-4 h-4"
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
                Express Delivery
              </div>
            </div>
          </div>
        </section>

        {/* ════════════════════════════════════════════
            ACCORDION — PRODUCT DETAILS
        ════════════════════════════════════════════ */}
        <section
          id="product-details-accordion"
          className="max-w-4xl mx-auto px-8 py-20 lg:py-28"
        >
          <div className="border-t border-outline-variant/20">
            {/* Details & Care */}
            <div className="border-b border-outline-variant/20">
              <button
                onClick={() => toggleAccordion("details")}
                className="flex justify-between items-center w-full py-8 cursor-pointer group"
              >
                <span className="text-[12px] uppercase tracking-[0.2em] font-semibold text-ecru group-hover:text-champagne transition-colors duration-300">
                  DETAILS & CARE
                </span>
                <svg
                  className={`w-5 h-5 text-champagne transition-transform duration-300 ${
                    openAccordion === "details" ? "rotate-45" : ""
                  }`}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="1.5"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 4.5v15m7.5-7.5h-15"
                  />
                </svg>
              </button>
              <div
                className={`overflow-hidden transition-all duration-500 ease-in-out ${
                  openAccordion === "details"
                    ? "max-h-[500px] opacity-100"
                    : "max-h-0 opacity-0"
                }`}
              >
                <div className="pb-10 grid grid-cols-1 md:grid-cols-2 gap-12 text-sm text-ecru-muted leading-relaxed">
                  <div>
                    <p className="mb-4">
                      Designed with a structured fit and meticulous attention to
                      detail. A modern essential crafted for the discerning.
                    </p>
                    <ul className="space-y-2 list-disc list-inside">
                      <li>Premium Heavyweight Fabric</li>
                      <li>Reinforced Stitching</li>
                      <li>Ribbed Collar Detail</li>
                      <li>Relaxed Silhouette</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="text-ecru text-[11px] font-semibold mb-4 uppercase tracking-[0.15em]">
                      Care Instructions
                    </h4>
                    <p>
                      Machine wash cold with like colors. Do not bleach. Lay
                      flat to dry to maintain structural integrity. Warm iron if
                      necessary.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Sizing & Fit */}
            <div className="border-b border-outline-variant/20">
              <button
                onClick={() => toggleAccordion("sizing")}
                className="flex justify-between items-center w-full py-8 cursor-pointer group"
              >
                <span className="text-[12px] uppercase tracking-[0.2em] font-semibold text-ecru group-hover:text-champagne transition-colors duration-300">
                  SIZING & FIT
                </span>
                <svg
                  className={`w-5 h-5 text-champagne transition-transform duration-300 ${
                    openAccordion === "sizing" ? "rotate-45" : ""
                  }`}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="1.5"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 4.5v15m7.5-7.5h-15"
                  />
                </svg>
              </button>
              <div
                className={`overflow-hidden transition-all duration-500 ease-in-out ${
                  openAccordion === "sizing"
                    ? "max-h-[500px] opacity-100"
                    : "max-h-0 opacity-0"
                }`}
              >
                <div className="pb-10 text-sm text-ecru-muted leading-relaxed">
                  <p className="mb-4">
                    This garment is designed for a true-to-size fit. We
                    recommend taking your standard size. For a more relaxed
                    look, consider sizing up.
                  </p>
                  <p>Model is 188cm / 6'2" and wears a Size L.</p>
                </div>
              </div>
            </div>

            {/* Shipping & Returns */}
            <div className="border-b border-outline-variant/20">
              <button
                onClick={() => toggleAccordion("shipping")}
                className="flex justify-between items-center w-full py-8 cursor-pointer group"
              >
                <span className="text-[12px] uppercase tracking-[0.2em] font-semibold text-ecru group-hover:text-champagne transition-colors duration-300">
                  SHIPPING & RETURNS
                </span>
                <svg
                  className={`w-5 h-5 text-champagne transition-transform duration-300 ${
                    openAccordion === "shipping" ? "rotate-45" : ""
                  }`}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="1.5"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 4.5v15m7.5-7.5h-15"
                  />
                </svg>
              </button>
              <div
                className={`overflow-hidden transition-all duration-500 ease-in-out ${
                  openAccordion === "shipping"
                    ? "max-h-[500px] opacity-100"
                    : "max-h-0 opacity-0"
                }`}
              >
                <div className="pb-10 text-sm text-ecru-muted leading-relaxed">
                  <p>
                    Complimentary standard shipping on all orders over ₹5,000.
                    Express delivery available. Returns accepted within 14 days
                    of receipt, provided items are unworn and in original
                    packaging.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* ════════════════════════════════════════════
          FOOTER
      ════════════════════════════════════════════ */}
      <footer className="bg-obsidian border-t border-outline-variant/20 py-10 lg:py-12 px-6 md:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 max-w-[1440px] mx-auto">
          {/* Brand + Copyright */}
          <div className="flex flex-col items-center md:items-start gap-2">
            <Link to="/" className="font-sans text-lg tracking-logo text-ecru">
              OBSIDIAN
            </Link>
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

export default ProductDetails;
