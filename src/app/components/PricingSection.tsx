import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/app/components/ui/card";
import { Button } from "@/app/components/ui/button";
import { Badge } from "@/app/components/ui/badge";
import { Check } from "lucide-react";
import { motion } from "motion/react";

const pricingPlans = [
  {
    name: "One-Time Report",
    description: "Perfect for single projects or specific reporting needs",
    price: "Starting at $500",
    popular: false,
    features: [
      "Single dashboard or report",
      "Data cleanup & structuring",
      "Custom design",
      "Documentation included",
      "1 round of revisions",
      "Email support",
    ],
  },
  {
    name: "Monthly Support",
    description: "Ongoing reporting and maintenance for growing teams",
    price: "Starting at $1,200/mo",
    popular: true,
    features: [
      "Up to 3 dashboards/reports",
      "Monthly updates & maintenance",
      "Priority support",
      "Unlimited revisions",
      "Training sessions",
      "Custom automation",
      "Dedicated Slack channel",
    ],
  },
  {
    name: "Custom Enterprise",
    description: "Tailored solutions for complex business needs",
    price: "Custom Quote",
    popular: false,
    features: [
      "Unlimited dashboards",
      "Advanced integrations",
      "Dedicated support",
      "On-site training",
      "SLA guarantees",
      "Custom development",
      "Ongoing consultation",
    ],
  },
];

export function PricingSection() {
  const scrollToContact = () => {
    const element = document.getElementById("contact");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="pricing" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Flexible Pricing Options
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Choose the engagement model that works best for your business. All
            plans include quality work and clear communication.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8 max-w-6xl mx-auto">
          {pricingPlans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative"
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-10">
                  <Badge className="bg-accent text-accent-foreground px-4 py-1">
                    Most Popular
                  </Badge>
                </div>
              )}
              <Card
                className={`h-full ${
                  plan.popular
                    ? "border-2 border-primary shadow-xl scale-105"
                    : "border-2 hover:border-primary/30"
                } transition-all duration-300`}
              >
                <CardHeader>
                  <CardTitle className="text-xl">{plan.name}</CardTitle>
                  <CardDescription className="text-base min-h-[40px]">
                    {plan.description}
                  </CardDescription>
                  <div className="mt-4">
                    <span className="text-3xl font-bold text-primary">
                      {plan.price}
                    </span>
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3 mb-6">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2">
                        <Check className="h-5 w-5 text-secondary flex-shrink-0 mt-0.5" />
                        <span className="text-base text-muted-foreground">
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>
                  <Button
                    className={`w-full ${
                      plan.popular
                        ? "bg-primary text-primary-foreground hover:bg-primary/90"
                        : "bg-accent text-accent-foreground hover:bg-accent/90"
                    }`}
                    onClick={scrollToContact}
                  >
                    {plan.price === "Custom Quote"
                      ? "Contact for Quote"
                      : "Get Started"}
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-12 text-center"
        >
          <p className="text-muted-foreground">
            Not sure which option is right for you?{" "}
            <button
              onClick={scrollToContact}
              className="text-primary hover:underline font-medium"
            >
              Let's discuss your needs
            </button>
          </p>
        </motion.div>
      </div>
    </section>
  );
}
