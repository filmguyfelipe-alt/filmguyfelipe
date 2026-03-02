import { useState } from "react";
import { Star, Send } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import AnimatedSection from "./AnimatedSection";

interface Review {
  id: number;
  name: string;
  rating: number;
  text: string;
  date: string;
}

const initialReviews: Review[] = [
  { id: 1, name: "Sarah M.", rating: 5, text: "Felipe captured our wedding beautifully. Every shot tells a story — we couldn't be happier!", date: "2025-01-15" },
  { id: 2, name: "Jake R.", rating: 5, text: "The motocross footage was insane. He knows exactly how to capture the action.", date: "2025-02-20" },
  { id: 3, name: "Emily T.", rating: 4, text: "Amazing drone work for our real estate listing. Professional and easy to work with.", date: "2025-03-01" },
];

const ReviewsSection = () => {
  const [reviews, setReviews] = useState<Review[]>(initialReviews);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ name: "", rating: 5, text: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.text.trim()) return;
    setReviews((prev) => [
      { ...form, id: Date.now(), date: new Date().toISOString().split("T")[0] },
      ...prev,
    ]);
    setForm({ name: "", rating: 5, text: "" });
    setShowForm(false);
  };

  return (
    <section className="section-padding">
      <div className="max-w-7xl mx-auto">
        <AnimatedSection>
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
            <div>
              <p className="text-xs tracking-[0.4em] text-muted-foreground mb-4 font-body uppercase">
                Testimonials
              </p>
              <h2 className="text-4xl md:text-6xl font-bold leading-[0.9]">
                Client
                <br />
                <span className="text-foreground/50">Reviews</span>
              </h2>
            </div>
            <button
              onClick={() => setShowForm(!showForm)}
              className="btn-cinematic mt-6 md:mt-0 self-start md:self-auto"
            >
              {showForm ? "Cancel" : "Leave a Review"}
            </button>
          </div>
        </AnimatedSection>

        <AnimatePresence>
          {showForm && (
            <motion.form
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              onSubmit={handleSubmit}
              className="border border-border p-8 mb-12 overflow-hidden"
            >
              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label className="text-[10px] tracking-[0.25em] uppercase text-muted-foreground font-body block mb-3">
                    Your Name
                  </label>
                  <input
                    required
                    maxLength={100}
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full bg-transparent border-b border-border py-3 text-foreground font-body text-sm focus:outline-none focus:border-foreground/60 transition-colors"
                  />
                </div>
                <div>
                  <label className="text-[10px] tracking-[0.25em] uppercase text-muted-foreground font-body block mb-3">
                    Rating
                  </label>
                  <div className="flex gap-2 py-3">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => setForm({ ...form, rating: s })}
                      >
                        <Star
                          size={20}
                          className={s <= form.rating ? "fill-[hsl(var(--purple-accent))] text-[hsl(var(--purple-accent))]" : "text-muted-foreground"}
                        />
                      </button>
                    ))}
                  </div>
                </div>
              </div>
              <div className="mb-6">
                <label className="text-[10px] tracking-[0.25em] uppercase text-muted-foreground font-body block mb-3">
                  Your Review
                </label>
                <textarea
                  required
                  maxLength={500}
                  rows={3}
                  value={form.text}
                  onChange={(e) => setForm({ ...form, text: e.target.value })}
                  className="w-full bg-transparent border-b border-border py-3 text-foreground font-body text-sm focus:outline-none focus:border-foreground/60 transition-colors resize-none"
                />
              </div>
              <button type="submit" className="btn-cinematic-filled group">
                Submit Review <Send size={14} className="ml-2" />
              </button>
            </motion.form>
          )}
        </AnimatePresence>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {reviews.map((review, i) => (
            <AnimatedSection key={review.id} delay={i * 0.1}>
              <div className="border border-border p-8 h-full hover:border-foreground/20 transition-colors duration-500">
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: 5 }).map((_, s) => (
                    <Star
                      key={s}
                      size={14}
                      className={s < review.rating ? "fill-[hsl(var(--purple-accent))] text-[hsl(var(--purple-accent))]" : "text-muted-foreground"}
                    />
                  ))}
                </div>
                <p className="text-sm text-muted-foreground font-body leading-relaxed mb-6">
                  "{review.text}"
                </p>
                <div className="flex items-center justify-between">
                  <p className="text-xs font-semibold">{review.name}</p>
                  <p className="text-[10px] text-muted-foreground font-body">{review.date}</p>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ReviewsSection;
