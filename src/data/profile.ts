export interface Profile {
  name: string;
  title: string;
  github: string;
  linkedin: string;
  email: string;
  resumeUrl: string;
}

export interface SkillGroup {
  title: string;
  skills: string[];
  summary: string;
  practicalUse: string;
}

export interface Project {
  title: string;
  description: string;
  technologies: string[];
  github: string;
  status: "Implemented" | "Locally validated" | "Deployment not claimed";
  overview: string;
  responsibilities: string[];
  architecture: string[];
  workflow: string[];
  learned: string[];
  image: string;
}

export const profile: Profile = {
  name: "Padigundla Ganesh",
  title: "DevOps & Cloud Engineer",
  github: "https://github.com/PADIGUNDLA",
  linkedin: "",
  email: "",
  resumeUrl: "/Padigundla-Ganesh-Portfolio-Website/Ganesh-DevOps-Resume.docx",
};

export const skillGroups: SkillGroup[] = [
  {
    title: "Cloud",
    summary:
      "Core AWS services for compute, storage, networking, identity, databases, and operational visibility.",
    practicalUse:
      "Use EC2 and Auto Scaling for compute, VPC for isolated networking, IAM for least-privilege access, ALB for traffic distribution, and CloudWatch for operational signals.",
    skills: [
      "AWS",
      "EC2",
      "VPC",
      "IAM",
      "S3",
      "RDS",
      "Load Balancers",
      "CloudWatch",
    ],
  },
  {
    title: "DevOps",
    summary:
      "Automation and delivery practices that turn source code and infrastructure definitions into repeatable releases.",
    practicalUse:
      "Use Git and GitHub for version control, Docker for portable applications, Kubernetes for orchestration, Jenkins for pipelines, Terraform for infrastructure, and Ansible for configuration.",
    skills: [
      "Docker",
      "Kubernetes",
      "Jenkins",
      "Terraform",
      "Ansible",
      "Git",
      "GitHub",
      "CI/CD",
    ],
  },
  {
    title: "Operating systems",
    summary:
      "Operating system fundamentals for administration, process management, permissions, networking, and troubleshooting.",
    practicalUse:
      "Linux and Ubuntu are used for server administration and automation; Windows is used for workstation operations and cross-platform understanding.",
    skills: ["Linux", "Ubuntu", "Windows"],
  },
  {
    title: "Scripting",
    summary:
      "Lightweight automation for repeatable operational tasks, validation, and data handling.",
    practicalUse:
      "Shell scripts automate system tasks and deployments, while Python fundamentals support tooling, API interactions, and small automation utilities.",
    skills: ["Bash", "Shell Scripting", "Python fundamentals"],
  },
  {
    title: "Monitoring",
    summary:
      "Metrics, logs, traces, dashboards, and alerts that show whether systems remain reliable.",
    practicalUse:
      "Prometheus collects metrics, Grafana presents dashboards, the ELK stack manages centralized logs, and OpenTelemetry provides portable telemetry.",
    skills: ["Prometheus", "Grafana", "ELK Stack", "OpenTelemetry"],
  },
  {
    title: "Networking",
    summary:
      "Network and application delivery concepts used to connect, protect, and route cloud workloads.",
    practicalUse:
      "Use DNS for discovery, HTTP/HTTPS for application traffic, TCP/IP for transport, load balancers for availability, and security groups for controlled access.",
    skills: [
      "DNS",
      "HTTP/HTTPS",
      "TCP/IP",
      "Load Balancing",
      "Security Groups",
    ],
  },
];

export const projects: Project[] = [
  {
    title: "Production-Grade Cloud-Native DevOps Platform",
    description:
      "Cloud-native DevOps platform covering infrastructure automation, CI/CD, container orchestration, monitoring, and centralized logging.",
    technologies: [
      "AWS",
      "Terraform",
      "Ansible",
      "Jenkins",
      "Docker",
      "Kubernetes",
      "Helm",
      "Prometheus",
      "Grafana",
      "ELK",
      "OpenTelemetry",
    ],
    github: "https://github.com/PADIGUNDLA/cloud-native-devops-platform",
    status: "Implemented",
    overview:
      "An end-to-end platform designed to demonstrate how source code moves from GitHub through build and delivery into a containerized, observable environment.",
    responsibilities: [
      "Organized infrastructure and application delivery workflows.",
      "Containerized services and prepared Kubernetes deployment definitions.",
      "Connected CI/CD automation with package and environment configuration.",
      "Applied observability concepts for metrics, logs, and tracing.",
    ],
    architecture: [
      "GitHub repository",
      "Jenkins CI/CD",
      "Docker images",
      "AWS / Kubernetes cluster",
      "Prometheus & Grafana",
      "ELK + OpenTelemetry",
    ],
    workflow: [
      "Developer commits source code",
      "Jenkins validates and builds the application",
      "Docker creates a versioned image",
      "Helm or Kubernetes definitions deploy the workload",
      "Telemetry services collect runtime signals",
    ],
    learned: [
      "Separating infrastructure, delivery, and runtime responsibilities",
      "Understanding container lifecycle and orchestration",
      "Tracing a deployment from source commit to running service",
      "Connecting observability to platform operations",
    ],
    image: "/Padigundla-Ganesh-Portfolio-Website/cloud-platform-flow.svg",
  },
  {
    title: "Production-Ready AWS Infrastructure Platform",
    description:
      "Reusable Terraform infrastructure configurations for secure, scalable AWS networking, compute, monitoring, and alerting.",
    technologies: [
      "AWS",
      "Terraform",
      "Linux",
      "CloudWatch",
      "SNS",
      "VPC",
      "EC2",
      "IAM",
      "Auto Scaling",
      "ALB",
    ],
    github: "",
    status: "Locally validated",
    overview:
      "A reusable infrastructure platform that uses Terraform modules to describe AWS networking and scalable compute resources as version-controlled configuration.",
    responsibilities: [
      "Designed reusable networking and compute configurations.",
      "Separated public access, private application resources, and identity controls.",
      "Added autoscaling, load balancing, and operational monitoring definitions.",
      "Validated locally and ran static security checks rather than claiming live deployment.",
    ],
    architecture: [
      "User traffic",
      "Application Load Balancer",
      "VPC public subnets",
      "EC2 Auto Scaling Group",
      "CloudWatch and SNS",
      "IAM and security groups",
    ],
    workflow: [
      "Terraform variables define an environment",
      "Modules create VPC, IAM, compute, and monitoring resources",
      "The plan is reviewed before any apply operation",
      "The load balancer distributes traffic across healthy instances",
      "CloudWatch and SNS provide operational visibility",
    ],
    learned: [
      "Writing infrastructure that can be reused between environments",
      "Planning secure network boundaries and access controls",
      "Using Terraform validation and plan output before deployment",
      "Clearly distinguishing validation from live cloud deployment",
    ],
    image: "/Padigundla-Ganesh-Portfolio-Website/aws-infrastructure-flow.svg",
  },
];

export const learningRoadmap = [
  {
    phase: "Foundations",
    period: "Completed",
    title: "Linux, networking, Git, and scripting",
    description:
      "Built an understanding of operating systems, command-line workflows, source control, TCP/IP, DNS, HTTP, and basic Bash/Python automation.",
  },
  {
    phase: "Cloud",
    period: "Current focus",
    title: "AWS infrastructure and security",
    description:
      "Practice EC2, VPC, IAM, S3, RDS, load balancing, autoscaling, CloudWatch, and infrastructure design using least-privilege principles.",
  },
  {
    phase: "DevOps",
    period: "In progress",
    title: "Containers and CI/CD",
    description:
      "Build repeatable pipelines with Docker, Kubernetes, Jenkins, GitHub Actions, configuration management, and infrastructure as code.",
  },
  {
    phase: "Operations",
    period: "Next",
    title: "Observability and reliability",
    description:
      "Strengthen metrics, centralized logging, tracing, alerting, incident analysis, capacity planning, and service reliability practices.",
  },
];

export const experience = [
  {
    period: "Training / Internship",
    organization: "Pyspider Institute",
    role: "DevOps Engineer Trainee",
    responsibilities: [
      "Practiced Linux system administration and shell scripting.",
      "Worked with Git, GitHub, Docker, Kubernetes, Jenkins, Terraform, and monitoring tools.",
      "Built practical cloud and DevOps labs while developing an understanding of CI/CD and infrastructure workflows.",
    ],
  },
];

export const education = {
  period: "2022–2026",
  institution: "Cambridge Institute of Technology, Bengaluru",
  degree: "B.E. Computer Science and Engineering",
  cgpa: "7.4",
};
