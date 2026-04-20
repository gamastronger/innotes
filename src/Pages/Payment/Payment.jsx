import { useDispatch, useSelector } from "react-redux";
import { Navigate, useNavigate } from "react-router-dom";
import { completeOrder } from "../../store/cartSlice";
import { formatRupiah } from "../../utils/currency";
import "./Payment.css";

const paymentGuides = {
  "va-bca": "Transfer ke Virtual Account BCA: 3901-8899-7766",
  "va-bni": "Transfer ke Virtual Account BNI: 8808-2277-6655",
  ewallet: "Pembayaran e-wallet aktif: OVO / GoPay / DANA",
  cod: "Bayar tunai ke kurir saat pesanan diterima.",
};

function Payment() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const cartItems = useSelector((state) => state.cart.cartItems);
  const checkoutDraft = useSelector((state) => state.cart.checkoutDraft);

  if (!cartItems.length || !checkoutDraft) {
    return <Navigate to="/cart" replace />;
  }

  const subtotal = cartItems.reduce(
    (total, item) => total + item.unitPrice * item.quantity,
    0,
  );
  const total = subtotal + (checkoutDraft.shippingCost || 0);

  const handlePay = () => {
    dispatch(
      completeOrder({
        paidAt: new Date().toISOString(),
        method: checkoutDraft.paymentMethod,
      }),
    );

    navigate("/payment/success");
  };

  return (
    <section className="payment-page">
      <div className="payment-box">
        <h1>Pembayaran</h1>
        <p>
          Metode: <strong>{checkoutDraft.paymentMethod.toUpperCase()}</strong>
        </p>

        <div className="payment-guide">
          <h3>Instruksi Pembayaran</h3>
          <p>{paymentGuides[checkoutDraft.paymentMethod]}</p>
        </div>

        <div className="payment-list">
          {cartItems.map((item) => (
            <div key={item.cartId} className="payment-item">
              <span>
                {item.name} x{item.quantity} ({item.size})
              </span>
              <strong>{formatRupiah(item.unitPrice * item.quantity)}</strong>
            </div>
          ))}
        </div>

        <div className="payment-total">
          <span>Subtotal</span>
          <strong>{formatRupiah(subtotal)}</strong>
        </div>
        <div className="payment-total">
          <span>Ongkir</span>
          <strong>{formatRupiah(checkoutDraft.shippingCost || 0)}</strong>
        </div>
        <div className="payment-total total-final">
          <span>Total Bayar</span>
          <strong>{formatRupiah(total)}</strong>
        </div>

        <button type="button" onClick={handlePay}>
          Bayar Sekarang (Simulasi)
        </button>
      </div>
    </section>
  );
}

export default Payment;
