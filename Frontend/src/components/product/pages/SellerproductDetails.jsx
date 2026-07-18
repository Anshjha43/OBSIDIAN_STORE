import { useState, useRef, useEffect, useCallback } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { useProduct } from "../hooks/useProduct.jsx";
import { useAuth } from "../../auth/hook/auth.hook.jsx";

const MAX_IMAGES = 5;

/* ── Currency symbol helper ── */
const currencySymbols = { INR: "₹", USD: "$", EUR: "€", GBP: "£", JPY: "¥" };
const fmt = (price, currency = "INR") => {
  const sym = currencySymbols[currency] || currency;
  return `${sym}${Number(price).toLocaleString("en-IN")}`;
};

export default function SellerproductDetails() {
  const { productId } = useParams();
  const navigate = useNavigate();
  const { handleProductDetails, handleAddNewVarients } = useProduct();
  const { handleLogout } = useAuth();
  const product = useSelector((state) => state.product.productDetails);
  const user = useSelector((state) => state.auth.user);
  const fileInputRef = useRef(null);

  /* ── Form State ── */
  const [attributes, setAttributes] = useState([{ key: "", value: "" }]);
  const [stock, setStock] = useState("");
  const [price, setPrice] = useState("");
  const [images, setImages] = useState([]);
  const [previews, setPreviews] = useState([]);
  const [isDragging, setIsDragging] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [activeTab, setActiveTab] = useState("variants");
  const [scrolled, setScrolled] = useState(false);
  const [expandedVariant, setExpandedVariant] = useState(null);

  /* ── Fetch product on mount ── */
  useEffect(() => {
    handleProductDetails(productId);
  }, [productId]);

  /* ── Scroll listener for nav shrink ── */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const onLogout = async () => {
    await handleLogout();
    navigate("/");
  };

  /* ══════════════════════════════════════
     ATTRIBUTE HANDLERS
  ══════════════════════════════════════ */
  const addAttribute = () => {
    setAttributes((prev) => [...prev, { key: "", value: "" }]);
  };

  const removeAttribute = (index) => {
    setAttributes((prev) => prev.filter((_, i) => i !== index));
  };

  const updateAttribute = (index, field, value) => {
    setAttributes((prev) =>
      prev.map((attr, i) => (i === index ? { ...attr, [field]: value } : attr))
    );
  };

  /* ══════════════════════════════════════
     IMAGE HANDLERS
  ══════════════════════════════════════ */
  const processFiles = (files) => {
    const remaining = MAX_IMAGES - images.length;
    const newFiles = Array.from(files).slice(0, remaining);
    if (newFiles.length === 0) return;

    const newPreviews = newFiles.map((file) => ({
      url: URL.createObjectURL(file),
      file,
    }));
    setImages((prev) => [...prev, ...newFiles]);
    setPreviews((prev) => [...prev, ...newPreviews]);
  };

  const handleFileChange = (e) => {
    processFiles(e.target.files);
    e.target.value = "";
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    processFiles(e.dataTransfer.files);
  };

  const removeImage = (index) => {
    URL.revokeObjectURL(previews[index]?.url);
    setImages((prev) => prev.filter((_, i) => i !== index));
    setPreviews((prev) => prev.filter((_, i) => i !== index));
  };

  /* ══════════════════════════════════════
     FORM SUBMISSION
  ══════════════════════════════════════ */
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitSuccess(false);

    try {
      const attrObj = {};
      attributes.forEach((attr) => {
        if (attr.key.trim() && attr.value.trim()) {
          attrObj[attr.key.trim()] = attr.value.trim();
        }
      });

      const data = {
        attributes: attrObj,
        stock: Number(stock),
        price: Number(price),
        images: previews.map((p) => ({ file: p.file })),
      };

      await handleAddNewVarients(productId, data);
      setSubmitSuccess(true);

      // Reset form
      setAttributes([{ key: "", value: "" }]);
      setStock("");
      setPrice("");
      previews.forEach((p) => URL.revokeObjectURL(p.url));
      setImages([]);
      setPreviews([]);

      // Refresh product data
      await handleProductDetails(productId);

      // Auto-dismiss success message
      setTimeout(() => setSubmitSuccess(false), 4000);
    } catch (error) {
      console.error("Error adding variant:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  /* ── Loading skeleton ── */
  if (!product) {
    return (
      <div className="min-h-screen bg-obsidian font-sans antialiased selection:bg-champagne selection:text-obsidian">
        <nav className="fixed top-0 w-full z-50 bg-obsidian/80 backdrop-blur-xl border-b border-outline-variant/20 flex justify-between items-center px-8 md:px-12 h-20">
          <Link
            to="/"
            className="font-sans text-2xl font-light tracking-logo text-ecru"
          >
            OBSIDIAN
          </Link>
        </nav>
        <main className="pt-32 pb-16 px-6 md:px-12 max-w-[1440px] mx-auto">
          {/* Product Info Skeleton */}
          <div className="mb-16">
            <div className="h-3 w-40 animate-pulse bg-surface-high mb-4" />
            <div className="h-12 w-2/3 animate-pulse bg-surface-high mb-4" />
            <div className="h-6 w-24 animate-pulse bg-surface-high mb-6" />
            <div className="h-4 w-full animate-pulse bg-surface-high mb-2" />
            <div className="h-4 w-4/5 animate-pulse bg-surface-high" />
          </div>
          {/* Variant Cards Skeleton */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(3)].map((_, i) => (
              <div
                key={i}
                className="bg-charcoal border border-outline-variant/20 p-6"
              >
                <div className="aspect-square animate-pulse bg-surface mb-4" />
                <div className="h-4 w-1/2 animate-pulse bg-surface-high mb-2" />
                <div className="h-4 w-1/3 animate-pulse bg-surface-high" />
              </div>
            ))}
          </div>
        </main>
      </div>
    );
  }

  const variants = product.Varient || [];

  return (
    <div className="min-h-screen bg-obsidian font-sans antialiased selection:bg-champagne selection:text-obsidian">
      {/* ════════════════════════════════════════════
          TOP NAV BAR
      ════════════════════════════════════════════ */}
      <nav
        className={`fixed top-0 w-full z-50 bg-obsidian/95 backdrop-blur-xl border-b border-outline-variant/20 flex justify-between items-center px-8 md:px-12 transition-all duration-500 ${
          scrolled ? "h-16" : "h-20"
        }`}
      >
        <Link
          to="/"
          className="font-sans text-2xl font-light tracking-logo text-ecru"
        >
          OBSIDIAN
        </Link>

        <div className="flex items-center gap-6">
          {user && (
            <span className="hidden md:inline font-label uppercase tracking-ultra text-[10px] text-ecru-muted">
              {user.fullname}
            </span>
          )}
          <Link
            to="/seller/dashboard"
            className="font-label uppercase tracking-ultra text-[10px] text-champagne border-b border-champagne/30 pb-0.5 hover:text-champagne-light transition-colors duration-300"
          >
            DASHBOARD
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
        </div>
      </nav>

      {/* ════════════════════════════════════════════
          MAIN CONTENT
      ════════════════════════════════════════════ */}
      <main className="pt-32 pb-16 px-6 md:px-12 max-w-[1440px] mx-auto">
        {/* ── Back to Dashboard ── */}
        <Link
          to="/seller/dashboard"
          className="inline-flex items-center gap-2 text-ecru-muted hover:text-champagne transition-colors duration-300 mb-10 group"
        >
          <svg
            className="w-4 h-4 group-hover:-translate-x-1 transition-transform duration-300"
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
          <span className="font-label uppercase tracking-ultra text-[10px]">
            BACK TO DASHBOARD
          </span>
        </Link>

        {/* ════════════════════════════════════════════
            PRODUCT INFO HEADER
        ════════════════════════════════════════════ */}
        <section
          id="product-info-header"
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 mb-16 lg:mb-20"
        >
          {/* Product Image */}
          <div className="lg:col-span-4">
            <div className="relative overflow-hidden aspect-[4/5] bg-charcoal group">
              {product.images && product.images.length > 0 ? (
                <img
                  src={product.images[0].url}
                  alt={product.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-all duration-700 ease-in-out"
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
            </div>
          </div>

          {/* Product Details */}
          <div className="lg:col-span-8 flex flex-col justify-center">
            <span className="text-champagne text-[10px] uppercase tracking-[0.3em] font-semibold mb-3">
              PRODUCT MANAGEMENT
            </span>
            <h1 className="font-serif text-4xl lg:text-5xl text-ecru leading-tight mb-4">
              {product.title}
            </h1>
            <p className="text-champagne font-label text-xl tracking-widest mb-6">
              {fmt(product.price, product.currency)}
            </p>
            <div className="w-full h-px bg-outline-variant/20 mb-6" />
            <p className="text-ecru-muted font-body text-sm leading-relaxed mb-8 max-w-2xl">
              {product.description}
            </p>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              <div className="bg-charcoal border border-outline-variant/20 p-5 group hover:border-outline-variant/40 transition-colors duration-300">
                <span className="font-label uppercase tracking-ultra text-[10px] text-ecru-muted group-hover:text-champagne transition-colors duration-300 block mb-2">
                  TOTAL VARIANTS
                </span>
                <span className="font-display text-3xl text-ecru">
                  {variants.length}
                </span>
              </div>
              <div className="bg-charcoal border border-outline-variant/20 p-5 group hover:border-outline-variant/40 transition-colors duration-300">
                <span className="font-label uppercase tracking-ultra text-[10px] text-ecru-muted group-hover:text-champagne transition-colors duration-300 block mb-2">
                  TOTAL STOCK
                </span>
                <span className="font-display text-3xl text-ecru">
                  {variants.reduce((sum, v) => sum + (v.stock || 0), 0)}
                </span>
              </div>
              <div className="bg-charcoal border border-outline-variant/20 p-5 group hover:border-outline-variant/40 transition-colors duration-300">
                <span className="font-label uppercase tracking-ultra text-[10px] text-ecru-muted group-hover:text-champagne transition-colors duration-300 block mb-2">
                  IMAGES
                </span>
                <span className="font-display text-3xl text-ecru">
                  {product.images?.length || 0}
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* ════════════════════════════════════════════
            TAB NAVIGATION
        ════════════════════════════════════════════ */}
        <div className="border-b border-outline-variant/20 mb-12 flex gap-0">
          <button
            onClick={() => setActiveTab("variants")}
            className={`px-8 py-5 font-label uppercase tracking-ultra text-[10px] lg:text-xs transition-all duration-300 border-b-2 -mb-px ${
              activeTab === "variants"
                ? "border-champagne text-champagne"
                : "border-transparent text-ecru-muted hover:text-ecru"
            }`}
          >
            EXISTING VARIANTS ({variants.length})
          </button>
          <button
            onClick={() => setActiveTab("add")}
            className={`px-8 py-5 font-label uppercase tracking-ultra text-[10px] lg:text-xs transition-all duration-300 border-b-2 -mb-px ${
              activeTab === "add"
                ? "border-champagne text-champagne"
                : "border-transparent text-ecru-muted hover:text-ecru"
            }`}
          >
            + ADD NEW VARIANT
          </button>
        </div>

        {/* ════════════════════════════════════════════
            EXISTING VARIANTS TAB
        ════════════════════════════════════════════ */}
        {activeTab === "variants" && (
          <section id="existing-variants" className="mb-20">
            {variants.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                {variants.map((variant, index) => (
                  <div
                    key={variant._id || index}
                    className="bg-charcoal border border-outline-variant/20 group hover:border-outline-variant/40 transition-all duration-500 overflow-hidden"
                  >
                    {/* Variant Image */}
                    <div className="relative aspect-square bg-surface overflow-hidden">
                      {variant.images && variant.images.length > 0 ? (
                        <img
                          src={variant.images[0].url}
                          alt={`Variant ${index + 1}`}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center">
                          <svg
                            className="w-10 h-10 text-outline-variant/30"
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
                      {/* Variant Number Badge */}
                      <div className="absolute top-3 left-3 bg-obsidian/80 backdrop-blur-sm border border-outline-variant/30 px-3 py-1.5">
                        <span className="font-label uppercase tracking-ultra text-[9px] text-champagne">
                          V{index + 1}
                        </span>
                      </div>
                      {/* Image Count */}
                      {variant.images && variant.images.length > 1 && (
                        <div className="absolute top-3 right-3 bg-obsidian/80 backdrop-blur-sm border border-outline-variant/30 px-3 py-1.5">
                          <span className="font-label text-[9px] text-ecru-muted">
                            {variant.images.length} imgs
                          </span>
                        </div>
                      )}
                    </div>

                    {/* Variant Details */}
                    <div className="p-5 lg:p-6">
                      {/* Price & Stock Row */}
                      <div className="flex justify-between items-center mb-4">
                        <span className="font-label text-champagne text-lg tracking-widest">
                          {fmt(variant.price?.amount, product.currency)}
                        </span>
                        <span
                          className={`font-label uppercase tracking-ultra text-[9px] px-3 py-1 border ${
                            variant.stock > 0
                              ? "border-champagne/30 text-champagne"
                              : "border-error/30 text-error"
                          }`}
                        >
                          {variant.stock > 0
                            ? `${variant.stock} IN STOCK`
                            : "OUT OF STOCK"}
                        </span>
                      </div>

                      {/* Attributes */}
                      {variant.attributes && (
                        <div className="space-y-2">
                          <button
                            onClick={() =>
                              setExpandedVariant(
                                expandedVariant === index ? null : index
                              )
                            }
                            className="flex items-center gap-2 w-full text-left"
                          >
                            <span className="font-label uppercase tracking-ultra text-[9px] text-ecru-muted">
                              ATTRIBUTES
                            </span>
                            <svg
                              className={`w-3 h-3 text-ecru-muted transition-transform duration-300 ${
                                expandedVariant === index ? "rotate-180" : ""
                              }`}
                              fill="none"
                              viewBox="0 0 24 24"
                              stroke="currentColor"
                              strokeWidth="2"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M19 9l-7 7-7-7"
                              />
                            </svg>
                          </button>

                          <div
                            className={`overflow-hidden transition-all duration-500 ease-in-out ${
                              expandedVariant === index
                                ? "max-h-[300px] opacity-100"
                                : "max-h-0 opacity-0"
                            }`}
                          >
                            <div className="pt-2 space-y-1.5">
                              {Object.entries(
                                variant.attributes instanceof Map
                                  ? Object.fromEntries(variant.attributes)
                                  : variant.attributes || {}
                              ).map(([key, value]) => (
                                <div
                                  key={key}
                                  className="flex justify-between items-center py-1.5 border-b border-outline-variant/10"
                                >
                                  <span className="font-label text-[11px] text-ecru-muted uppercase tracking-widest">
                                    {key}
                                  </span>
                                  <span className="font-body text-sm text-ecru">
                                    {value}
                                  </span>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              /* ── Empty State ── */
              <div className="flex flex-col items-center justify-center py-20 lg:py-28">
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
                      d="M20.25 7.5l-.625 10.632a2.25 2.25 0 01-2.247 2.118H6.622a2.25 2.25 0 01-2.247-2.118L3.75 7.5m5.25 0V6.375c0-1.036.84-1.875 1.875-1.875h2.25c1.035 0 1.875.84 1.875 1.875V7.5M10 11.25h4"
                    />
                  </svg>
                </div>
                <h3 className="font-display text-3xl text-ecru mb-3">
                  No variants yet
                </h3>
                <p className="font-body text-ecru-muted text-sm tracking-wide mb-8 text-center max-w-md">
                  This product has no variants. Add your first variant with
                  different attributes, pricing, and images.
                </p>
                <button
                  onClick={() => setActiveTab("add")}
                  className="bg-champagne text-obsidian px-8 py-3.5 font-label font-bold uppercase tracking-ultra text-xs hover:bg-champagne-light active:bg-champagne-dim transition-all duration-300"
                >
                  + ADD FIRST VARIANT
                </button>
              </div>
            )}
          </section>
        )}

        {/* ════════════════════════════════════════════
            ADD NEW VARIANT TAB
        ════════════════════════════════════════════ */}
        {activeTab === "add" && (
          <section id="add-variant" className="mb-20">
            <div className="max-w-3xl mx-auto">
              {/* Section Header */}
              <div className="mb-10">
                <h2 className="font-display text-3xl lg:text-4xl text-ecru mb-3">
                  New Variant
                </h2>
                <p className="font-body text-ecru-muted text-sm leading-relaxed">
                  Define the attributes, pricing, stock, and imagery for this
                  variant of{" "}
                  <span className="text-champagne">{product.title}</span>.
                </p>
              </div>

              {/* Success Message */}
              {submitSuccess && (
                <div className="mb-8 border border-champagne/30 bg-champagne/5 px-6 py-4 flex items-center gap-3 animate-[fadeIn_0.5s_ease-in-out]">
                  <svg
                    className="w-5 h-5 text-champagne shrink-0"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                  <span className="font-body text-sm text-champagne">
                    Variant added successfully! You can view it in the Existing
                    Variants tab.
                  </span>
                </div>
              )}

              <form onSubmit={handleSubmit}>
                {/* ── Attributes Section ── */}
                <div className="mb-10">
                  <div className="flex justify-between items-end mb-6">
                    <div>
                      <span className="font-label uppercase tracking-ultra text-[10px] text-ecru-muted block mb-1">
                        ATTRIBUTES
                      </span>
                      <p className="font-body text-ecru-muted/60 text-xs">
                        e.g. Size → M, Color → Black, Material → Cotton
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={addAttribute}
                      className="font-label uppercase tracking-ultra text-[10px] text-champagne border border-champagne/30 px-4 py-2 hover:bg-champagne/5 transition-all duration-300 flex items-center gap-2"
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
                      ADD
                    </button>
                  </div>

                  <div className="space-y-4">
                    {attributes.map((attr, index) => (
                      <div
                        key={index}
                        className="flex gap-4 items-end group/attr animate-[slideIn_0.3s_ease-out]"
                      >
                        {/* Key Input */}
                        <div className="relative flex-1">
                          <input
                            type="text"
                            value={attr.key}
                            onChange={(e) =>
                              updateAttribute(index, "key", e.target.value)
                            }
                            placeholder=" "
                            className="peer block w-full px-0 py-2 text-ecru bg-transparent border-0 border-b border-outline-variant/30 appearance-none focus:outline-none focus:ring-0 focus:border-champagne transition-colors text-sm tracking-[0.01em]"
                          />
                          <label className="absolute text-[11px] font-semibold text-outline uppercase tracking-[0.2em] duration-300 transform -translate-y-5 scale-75 top-2.5 origin-[0] peer-focus:text-champagne peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-5">
                            Attribute Name
                          </label>
                        </div>

                        {/* Value Input */}
                        <div className="relative flex-1">
                          <input
                            type="text"
                            value={attr.value}
                            onChange={(e) =>
                              updateAttribute(index, "value", e.target.value)
                            }
                            placeholder=" "
                            className="peer block w-full px-0 py-2 text-ecru bg-transparent border-0 border-b border-outline-variant/30 appearance-none focus:outline-none focus:ring-0 focus:border-champagne transition-colors text-sm tracking-[0.01em]"
                          />
                          <label className="absolute text-[11px] font-semibold text-outline uppercase tracking-[0.2em] duration-300 transform -translate-y-5 scale-75 top-2.5 origin-[0] peer-focus:text-champagne peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-5">
                            Value
                          </label>
                        </div>

                        {/* Remove Button */}
                        {attributes.length > 1 && (
                          <button
                            type="button"
                            onClick={() => removeAttribute(index)}
                            className="w-9 h-9 shrink-0 flex items-center justify-center border border-outline-variant/20 text-ecru-muted hover:text-error hover:border-error/30 transition-all duration-300 mb-0.5 opacity-0 group-hover/attr:opacity-100"
                          >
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
                                d="M6 18L18 6M6 6l12 12"
                              />
                            </svg>
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Divider */}
                <div className="w-full h-px bg-outline-variant/10 mb-10" />

                {/* ── Stock & Price Row ── */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mb-10">
                  {/* Stock */}
                  <div className="relative">
                    <input
                      type="number"
                      id="variant-stock"
                      value={stock}
                      onChange={(e) => setStock(e.target.value)}
                      placeholder=" "
                      required
                      min="0"
                      className="peer block w-full px-0 py-2 text-ecru bg-transparent border-0 border-b border-outline-variant/30 appearance-none focus:outline-none focus:ring-0 focus:border-champagne transition-colors text-sm tracking-[0.01em]"
                    />
                    <label
                      htmlFor="variant-stock"
                      className="absolute text-[11px] font-semibold text-outline uppercase tracking-[0.2em] duration-300 transform -translate-y-5 scale-75 top-2.5 origin-[0] peer-focus:text-champagne peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-5"
                    >
                      Stock Quantity
                    </label>
                  </div>

                  {/* Price */}
                  <div className="relative">
                    <input
                      type="number"
                      id="variant-price"
                      value={price}
                      onChange={(e) => setPrice(e.target.value)}
                      placeholder=" "
                      required
                      min="0"
                      step="0.01"
                      className="peer block w-full px-0 py-2 text-ecru bg-transparent border-0 border-b border-outline-variant/30 appearance-none focus:outline-none focus:ring-0 focus:border-champagne transition-colors text-sm tracking-[0.01em]"
                    />
                    <label
                      htmlFor="variant-price"
                      className="absolute text-[11px] font-semibold text-outline uppercase tracking-[0.2em] duration-300 transform -translate-y-5 scale-75 top-2.5 origin-[0] peer-focus:text-champagne peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-5"
                    >
                      Variant Price ({product.currency || "INR"})
                    </label>
                  </div>
                </div>

                {/* Divider */}
                <div className="w-full h-px bg-outline-variant/10 mb-10" />

                {/* ── Image Upload Section ── */}
                <div className="mb-10">
                  <label className="text-[11px] font-semibold text-outline uppercase tracking-[0.2em] block mb-4">
                    Variant Images (Up to {MAX_IMAGES})
                  </label>

                  {/* Drop Zone */}
                  <div
                    onClick={() =>
                      images.length < MAX_IMAGES &&
                      fileInputRef.current?.click()
                    }
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    onDrop={handleDrop}
                    className={`w-full h-32 border border-dashed flex flex-col items-center justify-center cursor-pointer transition-all duration-300 active:scale-[0.99] ${
                      isDragging
                        ? "border-champagne bg-champagne/5"
                        : images.length >= MAX_IMAGES
                        ? "border-outline-variant/20 opacity-40 cursor-not-allowed"
                        : "border-outline-variant/30 hover:border-champagne hover:bg-champagne/[0.02]"
                    }`}
                  >
                    <svg
                      className={`w-6 h-6 mb-2 transition-colors ${
                        isDragging ? "text-champagne" : "text-outline"
                      }`}
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth="1.5"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M12 16.5V9.75m0 0l3 3m-3-3l-3 3M6.75 19.5a4.5 4.5 0 01-1.41-8.775 5.25 5.25 0 0110.338-2.32 3.75 3.75 0 013.795 4.771A4.5 4.5 0 0118 19.5H6.75z"
                      />
                    </svg>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-ecru-muted">
                      {images.length >= MAX_IMAGES
                        ? "Maximum images reached"
                        : "Click or drag to upload"}
                    </p>
                    <p className="text-[9px] text-outline mt-1">
                      JPG, PNG, WEBP — Max 5 images
                    </p>
                  </div>

                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    multiple
                    onChange={handleFileChange}
                    className="hidden"
                    id="variant-images"
                  />

                  {/* Thumbnail Previews */}
                  <div className="grid grid-cols-5 gap-2 mt-3">
                    {Array.from({ length: MAX_IMAGES }).map((_, index) => (
                      <div
                        key={index}
                        className="relative aspect-square border border-outline-variant/20 flex items-center justify-center bg-obsidian overflow-hidden group/thumb"
                      >
                        {previews[index] ? (
                          <>
                            <img
                              src={previews[index].url}
                              alt={`Preview ${index + 1}`}
                              className="w-full h-full object-cover"
                            />
                            <button
                              type="button"
                              onClick={() => removeImage(index)}
                              className="absolute inset-0 bg-obsidian/70 flex items-center justify-center opacity-0 group-hover/thumb:opacity-100 transition-opacity duration-200"
                              aria-label={`Remove image ${index + 1}`}
                            >
                              <svg
                                className="w-4 h-4 text-error"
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
                            </button>
                          </>
                        ) : (
                          <svg
                            className="w-4 h-4 text-outline-variant/30"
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
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                {/* ── Submit Button ── */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  id="submit-variant-btn"
                  className="w-full bg-champagne text-obsidian font-bold text-xs uppercase py-5 px-8 tracking-[0.2em] hover:bg-champagne-light active:bg-champagne-dim active:scale-[0.99] transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3"
                >
                  {isSubmitting ? (
                    <>
                      {/* Spinner */}
                      <svg
                        className="animate-spin w-4 h-4"
                        fill="none"
                        viewBox="0 0 24 24"
                      >
                        <circle
                          className="opacity-25"
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="4"
                        />
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                        />
                      </svg>
                      PUBLISHING VARIANT...
                    </>
                  ) : (
                    "PUBLISH VARIANT"
                  )}
                </button>
              </form>
            </div>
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
          <a
            href="#"
            className="font-label uppercase tracking-ultra text-[10px] text-ecru-muted hover:text-champagne transition-colors duration-300"
          >
            Privacy
          </a>
          <a
            href="#"
            className="font-label uppercase tracking-ultra text-[10px] text-ecru-muted hover:text-champagne transition-colors duration-300"
          >
            Terms
          </a>
          <a
            href="#"
            className="font-label uppercase tracking-ultra text-[10px] text-ecru-muted hover:text-champagne transition-colors duration-300"
          >
            Contact
          </a>
        </div>
        <p className="font-label uppercase tracking-ultra text-[10px] text-ecru-muted">
          © 2026 OBSIDIAN. ALL RIGHTS RESERVED.
        </p>
      </footer>
    </div>
  );
}
