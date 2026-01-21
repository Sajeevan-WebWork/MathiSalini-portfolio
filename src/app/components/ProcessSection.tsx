import { MessageSquare, Search, Palette, Code, Rocket } from "lucide-react";
import { motion } from "motion/react";

const steps = [
  {
    number: 1,
    icon: MessageSquare,
    title: "Requirement Discussion",
    description:
      "We'll discuss your reporting needs, pain points, and desired outcomes.",
  },
  {
    number: 2,
    icon: Search,
    title: "Data Review & Planning",
    description:
      "I'll analyze your data sources and design the optimal solution architecture.",
  },
  {
    number: 3,
    icon: Palette,
    title: "Report / Dashboard Design",
    description:
      "You'll review mockups and provide feedback before development begins.",
  },
  {
    number: 4,
    icon: Code,
    title: "Implementation & Review",
    description: "I'll build your solution and iterate based on your feedback.",
  },
  {
    number: 5,
    icon: Rocket,
    title: "Delivery & Support",
    description:
      "Launch your solution with training, documentation, and ongoing support.",
  },
];

export function ProcessSection() {
  return (
    <section id="process" className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            A Clear, Proven Process
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            From initial consultation to delivery, I follow a structured
            approach that ensures your project succeeds.
          </p>
        </motion.div>

        {/* Desktop: Horizontal Timeline */}
        <div className="hidden lg:block">
          <div className="relative">
            {/* Connection Line */}
            <div className="absolute top-16 left-0 right-0 h-1 bg-muted">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: "100%" }}
                viewport={{ once: true }}
                transition={{ duration: 1.5, delay: 0.3 }}
                className="h-full bg-primary"
              />
            </div>

            {/* Steps */}
            <div className="grid grid-cols-5 gap-4 relative">
              {steps.map((step, index) => (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="flex flex-col items-center text-center"
                >
                  <div className="w-16 h-16 rounded-full bg-primary text-primary-foreground flex items-center justify-center mb-4 relative z-10 shadow-lg">
                    <step.icon className="h-7 w-7" />
                  </div>
                  <div className="bg-white rounded-lg p-4 border-2 border-muted hover:border-primary/30 transition-colors h-full">
                    <div className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-secondary/20 text-secondary font-bold mb-3 text-base">
                      {step.number}
                    </div>
                    <h3 className="font-semibold text-foreground mb-2 text-base">
                      {step.title}
                    </h3>
                    <p className="text-base text-muted-foreground">
                      {step.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Mobile & Tablet: Vertical Timeline */}
        <div className="lg:hidden space-y-6">
          {steps.map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="flex gap-4 relative"
            >
              {/* Connecting Line */}
              {index < steps.length - 1 && (
                <div className="absolute left-8 top-16 bottom-0 w-0.5 bg-muted -translate-x-1/2">
                  <motion.div
                    initial={{ height: 0 }}
                    whileInView={{ height: "100%" }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 + 0.3 }}
                    className="w-full bg-primary"
                  />
                </div>
              )}

              <div className="flex-shrink-0 w-16 h-16 rounded-full bg-primary text-primary-foreground flex items-center justify-center shadow-lg relative z-10">
                <step.icon className="h-7 w-7" />
              </div>

              <div className="flex-1 bg-white rounded-lg p-4 border-2 border-muted hover:border-primary/30 transition-colors">
                <div className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-secondary/20 text-secondary font-bold mb-2 text-base">
                  {step.number}
                </div>
                <h3 className="font-semibold text-foreground mb-2">
                  {step.title}
                </h3>
                <p className="text-base text-muted-foreground">
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
