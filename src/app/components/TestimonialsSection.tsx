import { Card, CardContent } from "@/app/components/ui/card";
import { Avatar, AvatarFallback } from "@/app/components/ui/avatar";
import { motion } from "motion/react";
import { Star } from "lucide-react";

const testimonials = [
  {
    id: 1,
    name: "Sarah Mitchell",
    role: "Operations Director",
    company: "TechFlow Solutions",
    content:
      "Working with this data expert transformed how we handle reporting. Our monthly reports now take 2 hours instead of 20. The Power BI dashboards are exactly what we needed.",
    rating: 5,
    initials: "SM",
  },
  {
    id: 2,
    name: "James Rodriguez",
    role: "Founder & CEO",
    company: "GrowthLabs",
    content:
      "The Google Sheets automation is a game-changer. Our finance team can now focus on analysis instead of data entry. Professional, responsive, and delivered ahead of schedule.",
    rating: 5,
    initials: "JR",
  },
  {
    id: 3,
    name: "Emily Chen",
    role: "Sales Manager",
    company: "Retail Pro Inc",
    content:
      "Finally, we have real-time visibility into our sales performance. The dashboard is intuitive and beautiful. Our team actually enjoys using it daily.",
    rating: 5,
    initials: "EC",
  },
  {
    id: 4,
    name: "Michael Thompson",
    role: "Finance Lead",
    company: "SaaS Ventures",
    content:
      "Exceptional attention to detail and clear communication throughout the project. The automated reports are error-free and save us countless hours every month.",
    rating: 5,
    initials: "MT",
  },
  {
    id: 5,
    name: "Lisa Wang",
    role: "Product Manager",
    company: "DataDriven Co",
    content:
      "The custom KPI dashboard provides exactly the insights we need. The training and documentation made it easy for our team to get started immediately.",
    rating: 5,
    initials: "LW",
  },
  {
    id: 6,
    name: "David Brown",
    role: "COO",
    company: "Manufacturing Plus",
    content:
      "Outstanding work on our operations dashboard. We identified inefficiencies we didn't know existed and have already seen ROI. Highly recommend!",
    rating: 5,
    initials: "DB",
  },
];

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Trusted by Business Leaders
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Don't just take my word for it. Here's what clients say about
            working with me.
          </p>
          <div className="mt-6 flex items-center justify-center gap-8 flex-wrap text-base text-muted-foreground">
            <div className="flex items-center gap-2">
              <span className="font-semibold text-2xl text-primary">30+</span>
              <span>Happy Clients</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-semibold text-2xl text-primary">4.9/5</span>
              <span>Average Rating</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-semibold text-2xl text-primary">98%</span>
              <span>Client Retention</span>
            </div>
          </div>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="h-full hover:shadow-lg transition-shadow duration-300 border-2 hover:border-primary/20">
                <CardContent className="pt-6">
                  {/* Rating Stars */}
                  <div className="flex gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star
                        key={i}
                        className="h-4 w-4 fill-accent text-accent"
                      />
                    ))}
                  </div>

                  {/* Testimonial Content */}
                  <p className="text-muted-foreground mb-6 italic">
                    "{testimonial.content}"
                  </p>

                  {/* Author Info */}
                  <div className="flex items-center gap-3">
                    <Avatar className="h-10 w-10 bg-primary text-primary-foreground">
                      <AvatarFallback>{testimonial.initials}</AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="font-semibold text-foreground">
                        {testimonial.name}
                      </div>
                      <div className="text-base text-muted-foreground">
                        {testimonial.role}
                      </div>
                      <div className="text-base text-muted-foreground">
                        {testimonial.company}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
