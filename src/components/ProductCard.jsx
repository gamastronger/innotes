function ProductCard({image, name, price}) {

    return (
        <div className="product-card">
            <img src={image} alt={name} />
            <h4>{name}</h4>
            <p className="price">{price}</p>
        </div>
    )
}

export default ProductCard;