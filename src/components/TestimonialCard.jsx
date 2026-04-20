function TestimonialCard({name, role, image, message}) {
    return (
        <div className="testimonial-card">
            <div className="testimonial-user">
                <img src={image} alt={name} />
                <div>
                <strong>{name}</strong>
                <span>{role}</span>
                </div>
            </div>
            <p>
                {message}
            </p>
        </div>
    )
}

export default TestimonialCard;