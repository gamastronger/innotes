import { useDispatch } from "react-redux";
import { Link } from "react-router-dom";
import { addCustomItem } from "../store/cartSlice";
import { formatRupiah } from "../utils/currency";

function ProductCard({ id, image, name, price, description }) {
    const dispatch = useDispatch();

    const handleQuickAdd = () => {
        dispatch(
            addCustomItem({
                productId: id,
                name,
                image,
                size: "M",
                shirtColor: "Putih",
                printMethod: "Tanpa custom",
                designText: "-",
                designTextColor: "#111111",
                designScale: 100,
                drawingDataUrl: "",
                uploadedImage: "",
                unitPrice: price,
                quantity: 1,
            })
        );
    };

    return (
        <div className="product-card">
            <img src={image} alt={name} />
            <h4>{name}</h4>
            <p className="price">{formatRupiah(price)}</p>
            <p className="product-description">{description}</p>

            <div className="product-actions">
                <Link className="btn-design" to={`/design/${id}`}>
                    Custom Design
                </Link>
                <button type="button" className="btn-add-cart" onClick={handleQuickAdd}>
                    Add Cart
                </button>
            </div>
        </div>
    );
}

export default ProductCard;