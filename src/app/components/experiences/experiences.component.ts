// Experiences section displaying education and career history

import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Experience {
  title: string;
  subtitle?: string;
  period: string;
  role: string;
  description: string;
  highlights?: string[];
  link?: string;
  linkText?: string;
}

interface Award {
  title: string;
  date: string;
}

@Component({
  selector: 'app-experiences',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './experiences.component.html',
  styleUrl: './experiences.component.scss',
})
export class ExperiencesComponent {
  education: Experience[] = [
    {
      title: 'Northwestern State University',
      period: 'Jan 2011 - May 2017',
      role: "Bachelor's - Computer Information Systems, Application Development",
      description:
        'Focused on application development with a concentration in Java, JavaScript, HTML, CSS3, SQL, PHP, and object-oriented programming. Also gained experience in business management, working in administration and finance.',
      link: 'https://nsula.edu',
      linkText: 'Northwestern State University',
    },
  ];

  awards: Award[] = [
    {
      title: 'Blackbaud - "Always aiming higher"',
      date: 'June 2026',
    },
    {
      title: 'Blackbaud - Datacenter migration deadline award',
      date: 'October 2026',
    },
    {
      title: 'Blackbaud Off The Grid hackathon - "Best Use of Microsoft Power Platform"',
      date: 'August 2021',
    },
  ];

  careers: Experience[] = [
    {
      title: 'Blackbaud',
      subtitle: 'Remote',
      period: 'Dec 2020 - Present',
      role: 'Senior Software Engineer',
      description:
        'Cloud software for nonprofits. Led a product migration from a private datacenter to Azure and built the automation that moved thousands of customer sites.',
      highlights: [
        'Led a product migration to Azure: took over a stalled datacenter exit, re-planned it and coordinated about 25 people across five teams and two vendors. Seven production databases of 1 to 11 TB each and about 200 customers cut over in one 8-hour window',
        'Technical lead for an Oracle Forms 6i to 14c upgrade: built the new WebLogic environments, converted the forms and ran the cutover',
        'Designed and built a relocation data service in C# / .NET 8 on Azure Cosmos DB with an Angular planning app; more than 3,000 customer sites were relocated through it',
        'Main developer of the relocation automation (PowerShell, Azure Automation) that moved more than 4,500 customer sites for three products out of five private datacenters',
        'Primary engineer on more than 30 overnight production waves covering over 650 customer sites',
        'Built a new US Azure production site in six weeks with several engineers; it became the default site for new US customers',
        'Security and compliance: outbound traffic inspection, central logging and automated customer-to-server mapping in ServiceNow for four products',
        'Interview panel member for more than 50 interviews, mentor to new senior engineers, and member of the company AI Champions group',
      ],
      link: 'https://www.blackbaud.com/',
      linkText: 'blackbaud.com',
    },
    {
      title: 'HeyKiddo LLC',
      subtitle: 'Philadelphia, PA (Remote)',
      period: 'Jan 2019 - Dec 2025',
      role: 'Director of Technology',
      description:
        "Parent-coaching app for children's social and emotional skills. Built the mobile app, backend services and AI assistant, and led the developers. The app is rated 4.8 on the App Store.",
      highlights: [
        'Built the product end to end: an iOS and Android app (NativeScript, Angular, TypeScript), five containerised backend services, an admin portal and eleven scheduled Azure Functions',
        'Built the AI coaching assistant on the OpenAI API with a real-time streaming service, saved conversations, AI-generated insights and AI search',
        'Split a single backend into separate services, then led their rewrite in TypeScript with OpenAPI documentation and automated tests',
        'Designed, provisioned and ran the Azure platform: App Service containers behind Front Door with a web application firewall, private endpoints, Key Vault, Cosmos DB replicated across two regions, and PostgreSQL',
        'Shipped subscriptions on four payment providers (Stripe, Apple, Google Play, RevenueCat) with web checkout, free trials and coupon codes',
        'Led the developers: owned the backlog, reviewed 341 pull requests from 12 developers, and ran testing, beta and app-store releases',
        'Built every prototype behind three National Science Foundation grants totalling more than $2M, and co-wrote their technical sections',
      ],
      link: 'https://hey-kiddo.com',
      linkText: 'hey-kiddo.com',
    },
    {
      title: 'Real Vision Software',
      subtitle: 'Alexandria, LA (Remote)',
      period: 'May 2015 - Dec 2020',
      role: 'Software Engineer',
      description:
        'Document management on IBM i (AS/400), used by over 1,000 customers in health care, transportation and finance.',
      highlights: [
        'Worked across the whole stack: RPG, SQL and CL programs on the host, Java services, and Ext JS web and mobile front ends',
        'Wrote about 25 Java document-processing utilities: TIFF, PDF and PDF/A conversion, OCR, merging, Office-to-PDF, and redaction of Social Security and card numbers',
        'Built real-time links between browser and host with WebSocket servers in Java, plus a Chrome extension, camera capture and signature-pad capture for court document intake',
        'Built a proof of concept for an Azure-hosted version of the product, with trial conversions of document archives of up to 70 GB',
        'Mentored several interns',
      ],
      link: 'https://realvisionsoftware.com',
      linkText: 'realvisionsoftware.com',
    },
  ];
}
