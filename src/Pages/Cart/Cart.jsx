import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { removeItem, updateItemQuantity } from "../../store/cartSlice";
import { formatRupiah } from "../../utils/currency";
import "./Cart.css";

function Cart() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.cartItems);

  const subtotal = cartItems.reduce(
    (total, item) => total + item.quantity * item.unitPrice,
    0,
  );

  if (!cartItems.length) {
    return (
      <section className="cart-page">
        <div className="cart-empty">
          <h2>Keranjang masih kosong</h2>
          <p>
            Pilih produk dulu lalu custom desain untuk melanjutkan checkout.
          </p>
          <Link to="/products">Lihat Produk</Link>
        </div>
      </section>
    );
  }

  return (
    <section className="cart-page">
      <div className="cart-layout">
        <div className="cart-list">
          <h1>Keranjang Belanja</h1>
          {cartItems.map((item) => (
            <article key={item.cartId} className="cart-item">
              <img src={item.image} alt={item.name} />

              <div>
                <h3>{item.name}</h3>
                <p>
                  Ukuran {item.size} | {item.shirtColor} | {item.printMethod}
                </p>
                <p>
                  Area Print: {item.printArea?.width || "-"} x{" "}
                  {item.printArea?.height || "-"} cm
                </p>
                <strong>{formatRupiah(item.unitPrice)}</strong>
              </div>

              <div className="cart-qty">
                <label htmlFor={`qty-${item.cartId}`}>Qty</label>
                <input
                  id={`qty-${item.cartId}`}
                  type="number"
                  min="1"
                  value={item.quantity}
                  onChange={(event) =>
                    dispatch(
                      updateItemQuantity({
                        cartId: item.cartId,
                        quantity: Number(event.target.value),
                      }),
                    )
                  }
                />
                <button
                  type="button"
                  onClick={() => dispatch(removeItem(item.cartId))}
                >
                  Hapus
                </button>
              </div>
            </article>
          ))}
        </div>

        <aside className="cart-summary">
          <h2>Ringkasan</h2>
          <div className="cart-row">
            <span>Subtotal</span>
            <strong>{formatRupiah(subtotal)}</strong>
          </div>
          <p>Biaya pengiriman akan dihitung saat checkout.</p>

          <button type="button" onClick={() => navigate("/checkout")}>
            Lanjut Checkout
          </button>
          <Link to="/products">Tambah Produk</Link>
        </aside>
      </div>
    </section>
  );
}

export default Cart;
