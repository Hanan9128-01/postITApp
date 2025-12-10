const Footer = () => {
  return (
    <footer
      style={{
        backgroundColor: "#072e68fff", // لون الخلفية أزرق
        color: "white",             // لون النص أبيض
        textAlign: "center",        // توسيط النص
        padding: "15px 0",          // مسافة داخلية
        position: "fixed",          // ثابت أسفل الصفحة
        bottom: 0,
        width: "100%",
        boxShadow: "0 -2px 5px rgba(0,0,0,0.2)", // ظل خفيف
      }}
    >
      -- Utas Event --
    </footer>
  );
};

export default Footer;