import { Star } from "lucide-react";
import AnimatedSection from "./AnimatedSection";

interface Testimonial {
  id: number;
  name: string;
  rating: number;
  text: string;
  role: string;
}

// ===== CUSTOMIZE YOUR TESTIMONIALS HERE =====
const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Your Client Name",
    rating: 5,
    text: "Add your first testimonial here. Replace this text with a real review from one of your clients.",
    role: "Wedding Client",
  },
  {
    id: 2,
    name: "Another Client",
    rating: 5,
    text: "Add your second testimonial here. Replace this text with a real review from one of your clients.",
    role: "Sports Photography",
  },
  {
    id: 3,
    name: "Third Client",
    rating: 5,
    text: "Add your third testimonial here. Replace this text with a real review from one of your clients.",
    role: "Travel Film",
  },
];
// ===== END CUSTOMIZABLE SECTION =====

const ReviewsSection = () => {
  return (
    <section className="section-padding">
      <div className="max-w-7xl mx-auto">
        <AnimatedSection>
          <div className="text-center mb-16">
            <p className="text-xs tracking-[0.4em] text-muted-foreground mb-4 font-body uppercase">
              Testimonials
            </p>
            <h2 className="text-4xl md:text-6xl font-bold leading-[0.9]">
              Client
              <br />
              <span className="text-foreground/50">Reviews</span>
            </h2>
          </div>
        </AnimatedSection>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {testimonials.map((review, i) => (
            <AnimatedSection key={review.id} delay={i * 0.1}>
              <div className="border border-border p-8 h-full hover:border-foreground/20 transition-colors duration-500">
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: 5 }).map((_, s) => (
                    <Star
                      key={s}
                      size={14}
                      className={
                        s < review.rating
                          ? "fill-[hsl(var(--purple-accent))] text-[hsl(var(--purple-accent))]"
                          : "text-muted-foreground"
                      }
                    />
                  ))}
                </div>
                <p className="text-sm text-muted-foreground font-body leading-relaxed mb-6">
                  "{review.text}"
                </p>
                <div>
                  <p className="text-xs font-semibold">{review.name}</p>
                  <p className="text-[10px] text-muted-foreground font-body mt-1">{review.role}</p>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>

        <AnimatedSection>
          <p className="text-center text-xs text-muted-foreground font-body mt-8">
            Edit the <code className="text-foreground/70">testimonials</code> array in ReviewsSection.tsx to customize
          </p>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default ReviewsSection;
