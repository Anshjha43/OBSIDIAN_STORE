import { useState, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useProduct } from "../hooks/useProduct.jsx";

const MAX_IMAGES = 5;

export const Createproduct = () => {
  const { handleCreateProduct } = useProduct();
  const navigate = useNavigate();
  const fileInputRef = useRef(null);

  const [formData, setFormData] = useState({
    title: "",
    price: "",
    currency: "INR",
    description: "",
  });

  const [images, setImages] = useState([]);
  const [previews, setPreviews] = useState([]);
  const [isDragging, setIsDragging] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const processFiles = (files) => {
    const remaining = MAX_IMAGES - images.length;
    const newFiles = Array.from(files).slice(0, remaining);

    if (newFiles.length === 0) return;

    const newPreviews = newFiles.map((file) => URL.createObjectURL(file));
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
    URL.revokeObjectURL(previews[index]);
    setImages((prev) => prev.filter((_, i) => i !== index));
    setPreviews((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const payload = new FormData();
      payload.append("title", formData.title);
      payload.append("price", formData.price);
      payload.append("currency", formData.currency);
      payload.append("description", formData.description);

      images.forEach((image) => {
        payload.append("images", image);
      });

      await handleCreateProduct(payload);
    } catch (error) {
      console.error("Error creating product:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="h-screen overflow-hidden bg-obsidian font-sans antialiased flex items-center justify-center px-6 md:px-12 lg:px-16">
      <div className="w-full max-w-[500px] mx-auto flex flex-col">
        {/* Brand Header */}
        <header className="mb-6 text-center">
          <h1 className="font-serif text-ecru text-4xl md:text-5xl tracking-[-0.02em] leading-[1.1]">
            OBSIDIAN
          </h1>
          <p className="font-sans text-ecru-muted text-sm mt-2 tracking-[0.01em] leading-relaxed">
            List a new product to your collection.
          </p>
        </header>

        {/* Divider */}
        <div className="relative flex items-center py-1.5 mb-5">
          <div className="flex-grow border-t border-outline-variant/20" />
          <span className="flex-shrink-0 mx-4 text-outline text-[10px] font-semibold uppercase tracking-[0.2em]">
            Product Details
          </span>
          <div className="flex-grow border-t border-outline-variant/20" />
        </div>

        {/* Create Product Form */}
        <form onSubmit={handleSubmit}>
          <div className="space-y-5">
            {/* Product Title */}
            <div className="relative">
              <input
                type="text"
                id="create-product-title"
                name="title"
                value={formData.title}
                onChange={handleChange}
                placeholder=" "
                required
                className="peer block w-full px-0 py-2 text-ecru bg-transparent border-0 border-b border-outline-variant/30 appearance-none focus:outline-none focus:ring-0 focus:border-champagne transition-colors text-sm tracking-[0.01em]"
              />
              <label
                htmlFor="create-product-title"
                className="absolute text-[11px] font-semibold text-outline uppercase tracking-[0.2em] duration-300 transform -translate-y-5 scale-75 top-2.5 origin-[0] peer-focus:text-champagne peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-5"
              >
                Product Title
              </label>
            </div>

            {/* Price & Currency Row */}
            <div className="flex gap-6">
              {/* Price */}
              <div className="relative flex-grow">
                <input
                  type="number"
                  id="create-product-price"
                  name="price"
                  value={formData.price}
                  onChange={handleChange}
                  placeholder=" "
                  required
                  min="0"
                  step="0.01"
                  className="peer block w-full px-0 py-2 text-ecru bg-transparent border-0 border-b border-outline-variant/30 appearance-none focus:outline-none focus:ring-0 focus:border-champagne transition-colors text-sm tracking-[0.01em]"
                />
                <label
                  htmlFor="create-product-price"
                  className="absolute text-[11px] font-semibold text-outline uppercase tracking-[0.2em] duration-300 transform -translate-y-5 scale-75 top-2.5 origin-[0] peer-focus:text-champagne peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-5"
                >
                  Price
                </label>
              </div>

              {/* Currency */}
              <div className="relative shrink-0 w-28">
                <select
                  id="create-product-currency"
                  name="currency"
                  value={formData.currency}
                  onChange={handleChange}
                  className="bg-transparent text-ecru border-0 border-b border-outline-variant/30 py-2 pl-0 pr-6 w-full focus:ring-0 focus:border-champagne text-sm appearance-none cursor-pointer tracking-[0.01em]"
                >
                  <option className="bg-charcoal text-ecru" value="INR">
                    INR (₹)
                  </option>
                  <option className="bg-charcoal text-ecru" value="USD">
                    USD ($)
                  </option>
                  <option className="bg-charcoal text-ecru" value="EUR">
                    EUR (€)
                  </option>
                  <option className="bg-charcoal text-ecru" value="GBP">
                    GBP (£)
                  </option>
                </select>
                <label
                  htmlFor="create-product-currency"
                  className="absolute text-[11px] font-semibold text-outline uppercase tracking-[0.2em] -top-3 left-0 origin-[0] scale-75"
                >
                  Currency
                </label>
                <svg
                  className="absolute right-0 top-1/2 -translate-y-1/2 pointer-events-none w-3.5 h-3.5 text-outline"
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
              </div>
            </div>

            {/* Description */}
            <div className="relative">
              <textarea
                id="create-product-description"
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder=" "
                required
                rows="3"
                className="peer block w-full px-0 py-2 text-ecru bg-transparent border-0 border-b border-outline-variant/30 appearance-none focus:outline-none focus:ring-0 focus:border-champagne transition-colors text-sm tracking-[0.01em] resize-none"
              />
              <label
                htmlFor="create-product-description"
                className="absolute text-[11px] font-semibold text-outline uppercase tracking-[0.2em] duration-300 transform -translate-y-5 scale-75 top-2.5 origin-[0] peer-focus:text-champagne peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-5"
              >
                Description
              </label>
            </div>
          </div>

          {/* Image Upload Section */}
          <div className="mt-5 space-y-3">
            <label className="text-[11px] font-semibold text-outline uppercase tracking-[0.2em] block">
              Product Images (Up to {MAX_IMAGES})
            </label>

            {/* Drop Zone */}
            <div
              onClick={() =>
                images.length < MAX_IMAGES && fileInputRef.current?.click()
              }
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              className={`w-full h-24 border border-dashed flex flex-col items-center justify-center cursor-pointer transition-colors duration-300 active:scale-[0.99] ${
                isDragging
                  ? "border-champagne bg-champagne/5"
                  : images.length >= MAX_IMAGES
                    ? "border-outline-variant/20 opacity-40 cursor-not-allowed"
                    : "border-outline-variant/30 hover:border-champagne"
              }`}
            >
              <svg
                className={`w-5 h-5 mb-2 transition-colors ${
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
            </div>

            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              multiple
              onChange={handleFileChange}
              className="hidden"
              id="create-product-images"
            />

            {/* Thumbnail Previews */}
            <div className="flex gap-2">
              {Array.from({ length: MAX_IMAGES }).map((_, index) => (
                <div
                  key={index}
                  className="relative aspect-square w-full border border-outline-variant/20 flex items-center justify-center bg-obsidian overflow-hidden group"
                >
                  {previews[index] ? (
                    <>
                      <img
                        src={previews[index]}
                        alt={`Preview ${index + 1}`}
                        className="w-full h-full object-cover"
                      />
                      <button
                        type="button"
                        onClick={() => removeImage(index)}
                        className="absolute inset-0 bg-obsidian/70 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200"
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

          {/* CTA Button */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-champagne text-obsidian font-medium text-xs uppercase py-3.5 px-8 tracking-[0.15em] hover:bg-champagne-light active:bg-champagne-dim transition-colors duration-300 mt-6 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isSubmitting ? "Publishing..." : "Publish Product"}
          </button>
        </form>

        {/* Back Link */}
        <div className="mt-4 text-center">
          <p className="text-sm text-ecru-muted tracking-[0.01em]">
            Changed your mind?{" "}
            <Link
              to="/dashboard"
              className="text-champagne hover:text-champagne-light transition-colors border-b border-champagne/30 pb-0.5 ml-1"
            >
              Back to Dashboard
            </Link>
          </p>
        </div>

        {/* Footer - Terms */}
        <div className="mt-4 text-center">
          <p className="text-[10px] font-semibold text-outline uppercase tracking-[0.18em] leading-relaxed">
            By publishing, you agree to our{" "}
            <a
              href="#"
              className="text-ecru hover:text-champagne transition-colors"
            >
              Seller Guidelines
            </a>{" "}
            &{" "}
            <a
              href="#"
              className="text-ecru hover:text-champagne transition-colors"
            >
              Terms of Service
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Createproduct;
