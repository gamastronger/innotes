import { useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Navigate, useNavigate } from "react-router-dom";
import { setCheckoutDraft } from "../../store/cartSlice";
import { formatRupiah } from "../../utils/currency";
import "./Checkout.css";

const shippingOptions = {
  jne: 22000,
  jnt: 20000,
  sicepat: 18000,
};

function Checkout() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.cartItems);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    postalCode: "",
    courier: "jne",
    paymentMethod: "va-bca",
  });

  const subtotal = useMemo(
    () =>
      cartItems.reduce(
        (total, item) => total + item.quantity * item.unitPrice,
        0,
      ),
    [cartItems],
  );

  const shippingCost = shippingOptions[formData.courier] || 0;
  const total = subtotal + shippingCost;

  if (!cartItems.length) {
    return <Navigate to="/cart" replace />;
  }

  const handleChange = (event) => {
    setFormData((prev) => ({
      ...prev,
      [event.target.name]: event.target.value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const requiredFields = [
      "name",
      "email",
      "phone",
      "address",
      "city",
      "postalCode",
    ];
    const hasEmpty = requiredFields.some((field) => !formData[field].trim());

    if (hasEmpty) {
      alert("Mohon isi semua data pengiriman terlebih dahulu.");
      return;
    }

    dispatch(
      setCheckoutDraft({
        customer: {
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
        },
        shipping: {
          address: formData.address,
          city: formData.city,
          postalCode: formData.postalCode,
          courier: formData.courier,
        },
        paymentMethod: formData.paymentMethod,
        shippingCost,
      }),
    );

    navigate("/payment");
  };

  return (
    <section className="checkout-page">
      <form className="checkout-form" onSubmit={handleSubmit}>
        <h1>Checkout</h1>

        <div className="checkout-grid">
          <label>
            Nama Lengkap
            <input name="name" value={formData.name} onChange={handleChange} />
          </label>

          <label>
            Email
            <input
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
            />
          </label>

          <label>
            No. Telepon
            <input
              name="phone"
              value={formData.phone}
              onChange={handleChange}
            />
          </label>

          <label>
            Kota
            <input name="city" value={formData.city} onChange={handleChange} />
          </label>
        </div>

        <label>
          Alamat Lengkap
          <textarea
            name="address"
            rows="3"
            value={formData.address}
            onChange={handleChange}
          />
        </label>

        <div className="checkout-grid">
          <label>
            Kode Pos
            <input
              name="postalCode"
              value={formData.postalCode}
              onChange={handleChange}
            />
          </label>

          <label>
            Kurir
            <select
              name="courier"
              value={formData.courier}
              onChange={handleChange}
            >
              <option value="jne">JNE Regular</option>
              <option value="jnt">J&T Express</option>
              <option value="sicepat">SiCepat Best</option>
            </select>
          </label>

          <label>
            Metode Pembayaran
            <select
              name="paymentMethod"
              value={formData.paymentMethod}
              onChange={handleChange}
            >
              <option value="va-bca">Virtual Account BCA</option>
              <option value="va-bni">Virtual Account BNI</option>
              <option value="ewallet">E-Wallet</option>
              <option value="cod">COD</option>
            </select>
          </label>
        </div>

        <div className="checkout-summary">
          <p>Subtotal: {formatRupiah(subtotal)}</p>
          <p>Ongkir: {formatRupiah(shippingCost)}</p>
          <strong>Total Bayar: {formatRupiah(total)}</strong>
        </div>

        <button type="submit">Lanjut ke Pembayaran</button>
      </form>
    </section>
  );
}

export default Checkout;
