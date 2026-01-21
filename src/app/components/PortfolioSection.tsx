import { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/app/components/ui/card";
import { Badge } from "@/app/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/app/components/ui/dialog";
import { motion } from "motion/react";
import { ExternalLink } from "lucide-react";

const portfolioItems = [
  {
    id: 1,
    title: "Sales Performance Dashboard",
    industry: "Retail E-Commerce",
    problem:
      "Manual monthly sales reports taking 15+ hours to compile from multiple sources.",
    solution:
      "Built automated Power BI dashboard connecting to Shopify, Google Analytics, and inventory systems.",
    tools: ["Power BI", "SQL", "Shopify API"],
    outcome:
      "Reduced reporting time by 90% (1.5 hours/month). Real-time visibility into sales trends.",
    image:
      "https://images.unsplash.com/photo-1608222351212-18fe0ec7b13b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMGRhc2hib2FyZCUyMGFuYWx5dGljc3xlbnwxfHx8fDE3Njg4NjExNTZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  },
  {
    id: 2,
    title: "Automated Monthly Finance Report",
    industry: "SaaS Startup",
    problem:
      "Finance team spending 20 hours/month manually consolidating data across platforms.",
    solution:
      "Created Google Sheets automation with custom scripts to pull data from Stripe, QuickBooks, and CRM.",
    tools: ["Google Sheets", "Apps Script", "Stripe API"],
    outcome:
      "98% time savings. Error-free reports delivered automatically on the 1st of each month.",
    image:
      "https://images.unsplash.com/photo-1762341110466-7d493b93ab4c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcHJlYWRzaGVldCUyMG9mZmljZSUyMHdvcmt8ZW58MXx8fHwxNzY4OTA0NTAxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  },
  {
    id: 3,
    title: "Operations KPI Dashboard",
    industry: "Manufacturing",
    problem:
      "No centralized view of operational metrics. Data scattered across Excel files.",
    solution:
      "Designed comprehensive Power BI dashboard tracking production, quality, and delivery metrics.",
    tools: ["Power BI", "Excel", "Data Modeling"],
    outcome:
      "Improved decision-making speed by 60%. Identified $50K in cost-saving opportunities.",
    image:
      "https://images.unsplash.com/photo-1744782211816-c5224434614f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXRhJTIwdmlzdWFsaXphdGlvbiUyMGNoYXJ0c3xlbnwxfHx8fDE3Njg4Mzk4MDh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  },
  {
    id: 4,
    title: "Customer Success Tracking",
    industry: "B2B Software",
    problem:
      "Customer health scores tracked manually in spreadsheets. No proactive alerting.",
    solution:
      "Built automated Google Sheets system with color-coded health scores and email alerts.",
    tools: ["Google Sheets", "Apps Script", "CRM Integration"],
    outcome:
      "Reduced customer churn by 25%. CS team now proactively addresses at-risk accounts.",
    image:
      "https://images.unsplash.com/photo-1606857521015-7f9fcf423740?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMHRlY2hub2xvZ3klMjBvZmZpY2V8ZW58MXx8fHwxNzY4ODI4Mzg4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  },
];

export function PortfolioSection() {
  const [selectedProject, setSelectedProject] = useState<
    (typeof portfolioItems)[0] | null
  >(null);

  return (
    <section id="portfolio" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Real Results, Real Impact
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            See how I've helped businesses transform their data into actionable
            insights.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {portfolioItems.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card
                className="h-full cursor-pointer hover:shadow-xl transition-all duration-300 border-2 hover:border-primary/30 overflow-hidden group"
                onClick={() => setSelectedProject(item)}
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-4">
                    <Badge
                      variant="secondary"
                      className="bg-white/90 text-foreground"
                    >
                      {item.industry}
                    </Badge>
                  </div>
                </div>
                <CardHeader>
                  <CardTitle className="flex items-start justify-between gap-2">
                    {item.title}
                    <ExternalLink className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors" />
                  </CardTitle>
                  <CardDescription>{item.problem}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {item.tools.map((tool) => (
                      <Badge key={tool} variant="outline" className="text-base">
                        {tool}
                      </Badge>
                    ))}
                  </div>
                  <p className="text-base font-medium text-secondary">
                    ✓ {item.outcome.split(".")[0]}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Project Details Modal */}
      <Dialog
        open={!!selectedProject}
        onOpenChange={() => setSelectedProject(null)}
      >
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          {selectedProject && (
            <>
              <DialogHeader>
                <DialogTitle className="text-2xl">
                  {selectedProject.title}
                </DialogTitle>
                <DialogDescription className="text-base">
                  <Badge variant="secondary" className="mt-2">
                    {selectedProject.industry}
                  </Badge>
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-6">
                <div className="relative h-64 rounded-lg overflow-hidden">
                  <img
                    src={selectedProject.image}
                    alt={selectedProject.title}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div>
                  <h4 className="font-semibold text-foreground mb-2">
                    Challenge
                  </h4>
                  <p className="text-muted-foreground">
                    {selectedProject.problem}
                  </p>
                </div>

                <div>
                  <h4 className="font-semibold text-foreground mb-2">
                    Solution
                  </h4>
                  <p className="text-muted-foreground">
                    {selectedProject.solution}
                  </p>
                </div>

                <div>
                  <h4 className="font-semibold text-foreground mb-2">
                    Tools Used
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.tools.map((tool) => (
                      <Badge key={tool} variant="outline">
                        {tool}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div className="bg-secondary/10 border border-secondary/20 rounded-lg p-4">
                  <h4 className="font-semibold text-secondary mb-2">Results</h4>
                  <p className="text-foreground">{selectedProject.outcome}</p>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
