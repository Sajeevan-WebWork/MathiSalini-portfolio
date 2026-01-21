import { FileSpreadsheet, BarChart3, Database, Settings } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/app/components/ui/card";
import { motion } from "motion/react";

const services = [
  {
    icon: FileSpreadsheet,
    title: "Google Sheets Reporting & Automation",
    description:
      "Streamline your reporting with automated Google Sheets solutions.",
    features: [
      "Automated reports",
      "Advanced formulas & functions",
      "Data validation & cleanup",
      "Scheduled updates",
      "Client-ready formats",
    ],
    color: "text-secondary",
  },
  {
    icon: BarChart3,
    title: "Power BI Dashboards",
    description: "Interactive dashboards that bring your data to life.",
    features: [
      "Interactive visualizations",
      "KPI tracking & monitoring",
      "Drill-down reports",
      "Business intelligence visuals",
      "Real-time data connections",
    ],
    color: "text-primary",
  },
  {
    icon: Database,
    title: "Data Cleanup & Structuring",
    description: "Transform messy data into organized, usable information.",
    features: [
      "Messy data cleanup",
      "CSV / Excel normalization",
      "Data modeling for reporting",
      "Quality assurance",
      "Documentation",
    ],
    color: "text-accent",
  },
  {
    icon: Settings,
    title: "Custom Reporting Solutions",
    description: "Tailored solutions designed for your unique business needs.",
    features: [
      "Custom dashboard design",
      "Business-specific metrics",
      "Integration support",
      "Training & documentation",
      "Ongoing maintenance",
    ],
    color: "text-chart-3",
  },
];

export function ServicesSection() {
  return (
    <section id="services" className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Services That Drive Results
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            From automation to visualization, I provide comprehensive data
            solutions that help you make better decisions faster.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="h-full hover:shadow-lg transition-shadow duration-300 border-2 hover:border-primary/20">
                <CardHeader>
                  <div
                    className={`w-12 h-12 rounded-lg bg-muted flex items-center justify-center mb-4 ${service.color}`}
                  >
                    <service.icon className="h-6 w-6" />
                  </div>
                  <CardTitle>{service.title}</CardTitle>
                  <CardDescription className="text-base">
                    {service.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {service.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2">
                        <span className="text-secondary mt-1">✓</span>
                        <span className="text-base text-muted-foreground">
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
