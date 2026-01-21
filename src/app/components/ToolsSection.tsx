import { motion } from "motion/react";
import { Badge } from "@/app/components/ui/badge";

const tools = [
  { name: "Google Sheets", level: "Expert" },
  { name: "Power BI", level: "Expert" },
  { name: "Microsoft Excel", level: "Advanced" },
  { name: "Apps Script", level: "Advanced" },
  { name: "SQL", level: "Intermediate" },
  { name: "Data Visualization", level: "Expert" },
  { name: "DAX", level: "Advanced" },
  { name: "Power Query", level: "Advanced" },
];

const bestPractices = [
  "Clean, maintainable code",
  "User-friendly interfaces",
  "Comprehensive documentation",
  "Performance optimization",
  "Mobile-responsive design",
  "Automated testing",
];

export function ToolsSection() {
  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Tools & Expertise
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Leveraging the best tools and following industry best practices to
            deliver exceptional results.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Tools & Technologies */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h3 className="text-xl font-semibold text-foreground mb-6 flex items-center gap-2">
              <span className="w-1 h-6 bg-primary rounded-full"></span>
              Technologies
            </h3>
            <div className="grid sm:grid-cols-2 gap-4">
              {tools.map((tool, index) => (
                <motion.div
                  key={tool.name}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                  className="bg-white rounded-lg p-4 border-2 border-muted hover:border-primary/30 transition-colors"
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-medium text-foreground">
                      {tool.name}
                    </span>
                    <Badge
                      variant={
                        tool.level === "Expert"
                          ? "default"
                          : tool.level === "Advanced"
                            ? "secondary"
                            : "outline"
                      }
                      className={
                        tool.level === "Expert"
                          ? "bg-secondary text-secondary-foreground"
                          : ""
                      }
                    >
                      {tool.level}
                    </Badge>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{
                        width:
                          tool.level === "Expert"
                            ? "100%"
                            : tool.level === "Advanced"
                              ? "85%"
                              : "70%",
                      }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: index * 0.05 + 0.3 }}
                      className={`h-full ${
                        tool.level === "Expert"
                          ? "bg-secondary"
                          : tool.level === "Advanced"
                            ? "bg-primary"
                            : "bg-accent"
                      }`}
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Best Practices */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h3 className="text-xl font-semibold text-foreground mb-6 flex items-center gap-2">
              <span className="w-1 h-6 bg-secondary rounded-full"></span>
              Best Practices
            </h3>
            <div className="bg-white rounded-lg border-2 border-muted p-6">
              <p className="text-muted-foreground mb-6">
                I follow industry best practices to ensure your solutions are
                reliable, maintainable, and scalable.
              </p>
              <ul className="space-y-3">
                {bestPractices.map((practice, index) => (
                  <motion.li
                    key={practice}
                    initial={{ opacity: 0, x: 10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                    className="flex items-start gap-3"
                  >
                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-secondary/20 text-secondary flex items-center justify-center text-base font-bold">
                      ✓
                    </span>
                    <span className="text-foreground">{practice}</span>
                  </motion.li>
                ))}
              </ul>
            </div>

            <div className="mt-6 bg-gradient-to-r from-primary/10 to-secondary/10 rounded-lg p-6 border border-primary/20">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xl font-bold">
                  5+
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-1">
                    Years of Experience
                  </h4>
                  <p className="text-base text-muted-foreground">
                    Delivering data solutions across multiple industries and
                    business sizes.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
