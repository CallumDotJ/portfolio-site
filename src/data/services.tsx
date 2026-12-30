import { Workflow, Plug, LayoutDashboard, Globe, Code, Wrench } from "lucide-react";

export const services = [
  {
    title: "Business Process Automation",
    icon: <Workflow className="w-10 h-10 text-cyan-400" />,
    description: "Turn repetitive reports, spreadsheet tasks and manual admin into reliable automated workflows.",
    price: "From £750",
    features: [
      "One clearly defined workflow",
      "Scheduled jobs and data processing",
      "Automated reports and notifications",
      "Testing and documented handover",
    ],
  },
  {
    title: "API & System Integrations",
    icon: <Plug className="w-10 h-10 text-cyan-400" />,
    description: "Connect the tools your business already uses so information moves between them without repeated manual entry.",
    price: "Fixed quote after scoping",
    features: [
      "Integrate existing software via APIs",
      "Webhooks and event-driven workflows",
      "Data synchronisation",
      "Error handling and validation",
    ],
  },
  {
    title: "Internal Tools & Dashboards",
    icon: <LayoutDashboard className="w-10 h-10 text-cyan-400" />,
    description: "Replace messy spreadsheets and disconnected workarounds with purpose-built software for your team.",
    price: "Fixed quote after scoping",
    features: [
      "Operational dashboards",
      "Custom forms and admin tools",
      "Reporting and data exports",
      "Secure authentication where required",
    ],
  },
  {
    title: "Custom Websites & Applications",
    icon: <Globe className="w-10 h-10 text-cyan-400" />,
    description: "Build a modern website or bespoke application that fits how your business works, not the other way around.",
    price: "Fixed quote after scoping",
    features: [
      "Responsive, performance-focused websites",
      "Content management systems",
      "Bespoke web and mobile applications",
      "SEO-friendly website development",
    ],
  },
  {
    title: "Agency Development Support",
    icon: <Code className="w-10 h-10 text-cyan-400" />,
    description: "Additional engineering capacity for agencies with a defined feature, integration or technical project to deliver.",
    price: "Fixed quote after scoping",
    features: [
      "Project-based subcontracting",
      "React, TypeScript and Node.js",
      "Work within an existing codebase",
      "Clear deliverables and handover",
    ],
  },
  {
    title: "Existing Software Improvements",
    icon: <Wrench className="w-10 h-10 text-cyan-400" />,
    description: "Improve a system you already rely on without committing to a full rebuild or ongoing development contract.",
    price: "Fixed quote after scoping",
    features: [
      "Targeted bug fixes and refactoring",
      "Performance and reliability improvements",
      "Feature additions",
      "Agreed scope and testing",
    ],
  },
];
