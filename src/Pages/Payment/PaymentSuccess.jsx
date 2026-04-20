import { Link, Navigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { formatRupiah } from "../../utils/currency";
import "./PaymentSuccess.css";

function PaymentSuccess() {
  const latestOrder = useSelector((state) => state.cart.latestOrder);

  if (!latestOrder) {
    return <Navigate to="/products" replace />;
  }

  return (
    <section className="success-page">
      <div className="success-box">
        <h1>Pembayaran Berhasil</h1>
        <p>
          Terima kasih, pesanan custom kamu sedang diproses oleh tim produksi.
        </p>

        <div className="success-meta">
          <p>
            Invoice: <strong>{latestOrder.id}</strong>
          </p>
          <p>
            Total: <strong>{formatRupiah(latestOrder.total)}</strong>
          </p>
        </div>

        <div className="success-actions">
          <Link to="/products">Belanja Lagi</Link>
          <Link to="/">Kembali ke Home</Link>
        </div>
      </div>
    </section>
  );
}

export default PaymentSuccess;
