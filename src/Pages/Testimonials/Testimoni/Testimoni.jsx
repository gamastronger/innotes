import TestimonialCard from "../../../components/TestimonialCard";
import "./Testimoni.css";

export default function Testimoni({title, description, testimonials}) {
  return (
    <section className="testimonials-section">
      <div className="testimonials-header">
        <h2>{title}</h2>
        <p>{description}</p>
      </div>

      <div className="testimonials-grid">
        {testimonials.map(({ id, name, image, role, message }) => (
          <TestimonialCard key={id} image={image} name={name} role={role} message={message}/>
        ))}

        
      </div>
    </section>
  );
}
