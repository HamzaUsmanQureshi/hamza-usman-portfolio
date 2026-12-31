import InitialsAvatar from "./InitialsAvatar";
import { Icon, Stars } from "./Icons";

export type SliderTestimonial = {
  name: string;
  role: string;
  quote: string;
};

export default function TestimonialSlider({
  items,
  variant = "light",
  showStars = true,
  className,
}: {
  items: readonly SliderTestimonial[];
  variant?: "light" | "dark";
  showStars?: boolean;
  className?: string;
}) {
  return (
    <div
      className={`slider slider--${variant}${className ? ` ${className}` : ""}`}
      data-slider
    >
      <div className="slider-viewport">
        {items.map((item, index) => (
          <figure
            key={`${item.name}-${index}`}
            className={`slide${index === 0 ? " is-active" : ""}`}
            data-slide
            hidden={index !== 0}
          >
            <div className="slide-avatar">
              <InitialsAvatar name={item.name} />
            </div>
            <figcaption className="slide-content">
              <div className="slide-head">
                <div className="slide-person">
                  <b>{item.name}</b>
                  {item.role ? <span>{item.role}</span> : null}
                </div>
                <span className="slide-quote-mark" aria-hidden="true">
                  <Icon name="quote" />
                </span>
              </div>
              {showStars ? <Stars /> : null}
              <blockquote>&ldquo;{item.quote}&rdquo;</blockquote>
            </figcaption>
          </figure>
        ))}
      </div>

      <div className="slider-controls">
        <div className="slider-dots" data-slider-dots>
          {items.map((item, index) => (
            <button
              key={`${item.name}-dot-${index}`}
              type="button"
              className={index === 0 ? "is-active" : undefined}
              data-slider-dot={index}
              aria-label={`Show testimonial ${index + 1}`}
              aria-pressed={index === 0 ? "true" : "false"}
            />
          ))}
        </div>
        <div className="slider-arrows">
          <button type="button" data-slider-prev aria-label="Previous testimonial">
            <Icon name="chevronLeft" />
          </button>
          <button type="button" data-slider-next aria-label="Next testimonial">
            <Icon name="chevronRight" />
          </button>
        </div>
      </div>
    </div>
  );
}
