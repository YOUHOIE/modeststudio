import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { base44 } from "@/api/base44Client";

export default function ContactFormComponent({ isMobile }) {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    region: "",
    area: "",
    notes: "",
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [showToast, setShowToast] = useState(false);

  const REGIONS = ["台北", "桃園", "新竹", "台中", "高雄", "其他"];
  const AREAS = ["10坪以下", "10-20坪", "20-30坪", "30-50坪", "50坪以上"];

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "請輸入姓名";
    }

    const phoneRegex = /^[0-9\-]{7,}$/;
    if (!formData.phone.trim()) {
      newErrors.phone = "請輸入電話";
    } else if (!phoneRegex.test(formData.phone)) {
      newErrors.phone = "電話格式無效";
    }

    if (!formData.region) {
      newErrors.region = "請選擇地區";
    }

    if (!formData.area) {
      newErrors.area = "請選擇預估坪數";
    }

    return newErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: "",
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const newErrors = validateForm();

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setLoading(true);
    try {
      await base44.entities.ContactForm.create({
        ...formData,
        submitted_at: new Date().toISOString(),
      });
      setFormData({ name: "", phone: "", region: "", area: "", notes: "" });
      setShowToast(true);
      setTimeout(() => setShowToast(false), 5000);
    } catch (error) {
      console.error("提交失敗:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ position: "relative" }}>

      {/* Toast 通知 */}
      {showToast && (
        <div style={{
          position: "fixed",
          bottom: "40px",
          left: "50%",
          transform: "translateX(-50%)",
          zIndex: 9999,
          background: "#2c2c2c",
          color: "#f9f7f4",
          padding: "18px 32px",
          display: "flex",
          alignItems: "center",
          gap: "14px",
          boxShadow: "0 8px 32px rgba(0,0,0,0.18)",
          minWidth: isMobile ? "90vw" : "360px",
          maxWidth: "480px",
          animation: "toastIn 0.35s ease",
        }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#c4b9a8" strokeWidth="1.5">
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
            <polyline points="22,4 12,14.01 9,11.01"/>
          </svg>
          <div>
            <p style={{ fontFamily: "'Noto Serif TC', serif", fontSize: "13px", fontWeight: 400, margin: "0 0 4px", letterSpacing: "0.05em" }}>感謝您的預約！</p>
            <p style={{ fontFamily: "'Noto Serif TC', serif", fontSize: "11px", fontWeight: 300, margin: 0, color: "#c4b9a8", letterSpacing: "0.05em", lineHeight: 1.6 }}>
              我們已收到您的資訊，將在 1-3 個工作天內聯繫您。
            </p>
          </div>
          <button onClick={() => setShowToast(false)} style={{ marginLeft: "auto", background: "none", border: "none", color: "#8a7f72", cursor: "pointer", padding: "0 0 0 8px", flexShrink: 0 }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>
        </div>
      )}
      <style>{`@keyframes toastIn { from { opacity: 0; transform: translateX(-50%) translateY(16px); } to { opacity: 1; transform: translateX(-50%) translateY(0); } }`}</style>
      {/* Form */}
      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: isMobile ? "20px" : "28px" }}>
        {/* Name */}
        <div>
          <label style={{ display: "block", fontSize: "12px", letterSpacing: "0.15em", color: "#2c2c2c", marginBottom: isMobile ? "10px" : "8px", fontFamily: "'Noto Serif TC', serif", fontWeight: 400 }}>
            姓名 <span style={{ color: "#d9534f" }}>*</span>
          </label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="請輸入您的姓名"
            style={{
              width: "100%",
              padding: isMobile ? "14px 16px" : "12px 14px",
              fontSize: isMobile ? "16px" : "14px",
              fontFamily: "'Noto Serif TC', serif",
              border: `1px solid ${errors.name ? "#d9534f" : "#e0d8cc"}`,
              background: "#ffffff",
              color: "#2c2c2c",
              boxSizing: "border-box",
              transition: "border-color 0.2s",
              outline: "none",
              minHeight: isMobile ? "48px" : "auto",
            }}
            onFocus={(e) => !errors.name && (e.target.style.borderColor = "#c4b9a8")}
            onBlur={(e) => !errors.name && (e.target.style.borderColor = "#e0d8cc")}
          />
          {errors.name && <p style={{ fontSize: "11px", color: "#d9534f", margin: "4px 0 0", fontFamily: "sans-serif" }}>{errors.name}</p>}
        </div>

        {/* Phone */}
        <div>
          <label style={{ display: "block", fontSize: "12px", letterSpacing: "0.15em", color: "#2c2c2c", marginBottom: isMobile ? "10px" : "8px", fontFamily: "'Noto Serif TC', serif", fontWeight: 400 }}>
            電話 <span style={{ color: "#d9534f" }}>*</span>
          </label>
          <input
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="例: 03-302-6131"
            style={{
              width: "100%",
              padding: isMobile ? "14px 16px" : "12px 14px",
              fontSize: isMobile ? "16px" : "14px",
              fontFamily: "'Noto Serif TC', serif",
              border: `1px solid ${errors.phone ? "#d9534f" : "#e0d8cc"}`,
              background: "#ffffff",
              color: "#2c2c2c",
              boxSizing: "border-box",
              transition: "border-color 0.2s",
              outline: "none",
              minHeight: isMobile ? "48px" : "auto",
            }}
            onFocus={(e) => !errors.phone && (e.target.style.borderColor = "#c4b9a8")}
            onBlur={(e) => !errors.phone && (e.target.style.borderColor = "#e0d8cc")}
          />
          {errors.phone && <p style={{ fontSize: "11px", color: "#d9534f", margin: "4px 0 0", fontFamily: "sans-serif" }}>{errors.phone}</p>}
        </div>

        {/* Region & Budget */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: "20px" }}>
          {/* Region */}
          <div>
            <label style={{ display: "block", fontSize: "12px", letterSpacing: "0.15em", color: "#2c2c2c", marginBottom: isMobile ? "10px" : "8px", fontFamily: "'Noto Serif TC', serif", fontWeight: 400 }}>
              地區 <span style={{ color: "#d9534f" }}>*</span>
            </label>
            <select
              name="region"
              value={formData.region}
              onChange={handleChange}
              style={{
                width: "100%",
                padding: isMobile ? "14px 16px" : "12px 14px",
                fontSize: isMobile ? "16px" : "14px",
                fontFamily: "'Noto Serif TC', serif",
                border: `1px solid ${errors.region ? "#d9534f" : "#e0d8cc"}`,
                background: "#ffffff",
                color: formData.region ? "#2c2c2c" : "#9a9a9a",
                boxSizing: "border-box",
                transition: "border-color 0.2s",
                outline: "none",
                cursor: "pointer",
                minHeight: isMobile ? "48px" : "auto",
              }}
              onFocus={(e) => !errors.region && (e.target.style.borderColor = "#c4b9a8")}
              onBlur={(e) => !errors.region && (e.target.style.borderColor = "#e0d8cc")}
            >
              <option value="">請選擇地區</option>
              {REGIONS.map(region => (
                <option key={region} value={region}>{region}</option>
              ))}
            </select>
            {errors.region && <p style={{ fontSize: "11px", color: "#d9534f", margin: "4px 0 0", fontFamily: "sans-serif" }}>{errors.region}</p>}
          </div>

          {/* Area */}
          <div>
            <label style={{ display: "block", fontSize: "12px", letterSpacing: "0.15em", color: "#2c2c2c", marginBottom: isMobile ? "10px" : "8px", fontFamily: "'Noto Serif TC', serif", fontWeight: 400 }}>
              預估坪數 <span style={{ color: "#d9534f" }}>*</span>
            </label>
            <select
              name="area"
              value={formData.area}
              onChange={handleChange}
              style={{
                width: "100%",
                padding: isMobile ? "14px 16px" : "12px 14px",
                fontSize: isMobile ? "16px" : "14px",
                fontFamily: "'Noto Serif TC', serif",
                border: `1px solid ${errors.area ? "#d9534f" : "#e0d8cc"}`,
                background: "#ffffff",
                color: formData.area ? "#2c2c2c" : "#9a9a9a",
                boxSizing: "border-box",
                transition: "border-color 0.2s",
                outline: "none",
                cursor: "pointer",
                minHeight: isMobile ? "48px" : "auto",
              }}
              onFocus={(e) => !errors.area && (e.target.style.borderColor = "#c4b9a8")}
              onBlur={(e) => !errors.area && (e.target.style.borderColor = "#e0d8cc")}
            >
              <option value="">請選擇預估坪數</option>
              {AREAS.map(area => (
                <option key={area} value={area}>{area}</option>
              ))}
            </select>
            {errors.area && <p style={{ fontSize: "11px", color: "#d9534f", margin: "4px 0 0", fontFamily: "sans-serif" }}>{errors.area}</p>}
          </div>
        </div>

        {/* Notes */}
        <div>
          <label style={{ display: "block", fontSize: "12px", letterSpacing: "0.15em", color: "#2c2c2c", marginBottom: isMobile ? "10px" : "8px", fontFamily: "'Noto Serif TC', serif", fontWeight: 400 }}>
            需求備註
          </label>
          <textarea
            name="notes"
            value={formData.notes}
            onChange={handleChange}
            placeholder="請告訴我們您的空間想像與需求..."
            rows={isMobile ? 4 : 5}
            style={{
              width: "100%",
              padding: isMobile ? "14px 16px" : "12px 14px",
              fontSize: isMobile ? "16px" : "14px",
              fontFamily: "'Noto Serif TC', serif",
              border: "1px solid #e0d8cc",
              background: "#ffffff",
              color: "#2c2c2c",
              boxSizing: "border-box",
              transition: "border-color 0.2s",
              outline: "none",
              resize: "vertical",
              minHeight: isMobile ? "120px" : "auto",
            }}
            onFocus={(e) => (e.target.style.borderColor = "#c4b9a8")}
            onBlur={(e) => (e.target.style.borderColor = "#e0d8cc")}
          />
        </div>

        {/* Submit */}
        <button
          type="submit"
          disabled={loading}
          style={{
            width: "100%",
            padding: isMobile ? "16px 36px" : "14px 36px",
            fontSize: isMobile ? "14px" : "12px",
            letterSpacing: "0.25em",
            fontFamily: "'Noto Serif TC', serif",
            fontWeight: 400,
            color: "#ffffff",
            background: loading ? "#b8aea0" : "#2c2c2c",
            border: "none",
            cursor: loading ? "not-allowed" : "pointer",
            transition: "background 0.2s",
            minHeight: isMobile ? "52px" : "auto",
          }}
          onMouseEnter={(e) => !loading && (e.target.style.background = "#1a1a1a")}
          onMouseLeave={(e) => !loading && (e.target.style.background = "#2c2c2c")}
        >
          {loading ? "提交中..." : "提交預約"}
        </button>


      </form>
    </div>
  );
}