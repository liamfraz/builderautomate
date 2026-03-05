import { BlogPost } from "./blog-types";

export const blogPosts2: BlogPost[] = [
  {
    slug: "automating-purchase-orders-step-by-step",
    title: "Automating Purchase Orders: A Step-by-Step Guide",
    excerpt:
      "A practical walkthrough for building an automated purchase order system using Power Automate and SharePoint.",
    author: "Liam Frazer",
    date: "2026-02-05",
    category: "Guides",
    readTimeMinutes: 12,
    keywords: [
      "purchase orders",
      "automation guide",
      "sharepoint",
      "power automate",
    ],
    content: `
<p>Purchase orders are one of the highest-value automation targets in construction. Every PO involves data entry, document generation, approval routing, supplier communication, and budget tracking. Automating this process with <a href="https://affiliate.example.com/power-automate" rel="nofollow sponsored" target="_blank">Microsoft Power Automate</a> can save 15-20 hours per week for a company processing 50+ POs monthly.</p>

<p>This guide walks through building a complete PO automation system from scratch.</p>

<h2>Prerequisites</h2>

<p>You will need a Microsoft 365 Business Standard or Premium license (which includes Power Automate), a SharePoint site for your project, and basic familiarity with Power Automate's flow designer. No coding is required.</p>

<h2>Step 1: Design Your Data Model</h2>

<p>Before building anything, define what data your PO system needs to capture. At minimum:</p>

<ul>
<li><strong>PO Header:</strong> PO number, date, project name, supplier, delivery address, requested by, approved by, status</li>
<li><strong>Line Items:</strong> Description, quantity, unit, unit price, total, cost code, tax</li>
<li><strong>Metadata:</strong> Creation timestamp, last modified, version, approval history</li>
</ul>

<p>Create two SharePoint lists: "Purchase Orders" for the header data and "PO Line Items" with a lookup column linking back to the parent PO. This relational structure keeps your data clean and queryable.</p>

<h2>Step 2: Build the Request Form</h2>

<p>You have two options here. A Microsoft Form works for simple POs with a fixed number of line items. For dynamic line items (where the requester can add as many rows as needed), build a Power App instead.</p>

<p>The Power App approach is more work upfront but dramatically better in practice. Use a gallery control bound to a collection for line items, with an "Add Line" button that appends a new blank row. Include a cost code dropdown populated from your chart of accounts in SharePoint.</p>

<p>For companies using <a href="https://affiliate.example.com/procore" rel="nofollow sponsored" target="_blank">Procore</a>, their built-in commitment module handles POs natively. But for companies using Microsoft 365 as their primary platform, this custom approach provides equivalent functionality at a fraction of the cost.</p>

<h2>Step 3: Generate Sequential PO Numbers</h2>

<p>PO numbers need to be sequential and unique. This is trickier than it sounds in a cloud environment where multiple people might submit POs simultaneously. The solution is a dedicated SharePoint list called "Number Sequences" with a single item tracking the last used PO number.</p>

<p>Your flow reads the current number, increments it, and writes it back — all within a "Do Until" loop that handles concurrency conflicts. The PO number format should include the year and project code: <code>PO-2026-PROJ01-0042</code>.</p>

<h2>Step 4: Route for Approval</h2>

<p>Construction PO approvals typically follow dollar thresholds:</p>

<ul>
<li>Under $1,000: Project engineer approves</li>
<li>$1,000 - $10,000: Project manager approves</li>
<li>$10,000 - $50,000: Construction manager approves</li>
<li>Over $50,000: Director approves</li>
</ul>

<p>Use Power Automate's "Start and wait for an approval" action with a switch statement on the PO total. The approval request should include an adaptive card showing the PO details, line items, and total — all formatted within the Teams notification so the approver does not need to open another application.</p>

<p>Include a reminder flow that nudges approvers after 24 hours and escalates after 48 hours. In construction, delayed POs mean delayed materials mean delayed projects.</p>

<h2>Step 5: Generate the PO Document</h2>

<p>Create a Word template with content controls mapped to your PO data fields. Store this template in SharePoint. When a PO is approved, the flow populates the template using the "Populate a Microsoft Word template" action, converts it to PDF, and saves it to a structured folder in SharePoint: <code>/Purchase Orders/2026/PROJ01/PO-2026-PROJ01-0042.pdf</code>.</p>

<p>The generated PDF should include your company logo, ABN, supplier details, line items with totals, delivery instructions, and terms and conditions.</p>

<h2>Step 6: Send to Supplier</h2>

<p>The flow emails the approved PO PDF to the supplier using the email address from your supplier list. Include a brief cover message and request delivery confirmation. Log the sent timestamp in the SharePoint PO record.</p>

<h2>Step 7: Budget Integration</h2>

<p>Every approved PO should update your project budget tracking. Create a "Committed Costs" column in your budget spreadsheet or SharePoint list that sums all approved POs by cost code. This gives project managers real-time visibility into committed versus budgeted amounts.</p>

<p>For more sophisticated budget tracking, consider integrating with <a href="https://affiliate.example.com/buildxact" rel="nofollow sponsored" target="_blank">Buildxact</a> for residential projects or <a href="https://affiliate.example.com/monday" rel="nofollow sponsored" target="_blank">Monday.com</a> for visual project tracking dashboards.</p>

<h2>Step 8: Receiving and Close-Out</h2>

<p>When materials arrive on site, the site team marks the PO as "Received" through a simple Power App. Partial receipts are supported — the PO status moves through "Ordered", "Partially Received", and "Complete". This receiving data feeds into invoice matching, closing the procure-to-pay loop.</p>

<h2>Maintenance and Optimisation</h2>

<p>After deploying your PO system, monitor these metrics: average time from request to approval, number of POs processed per week, rejection rate and reasons, and budget variance. Use Power BI to build a procurement dashboard that tracks these KPIs across all projects.</p>

<p>The system described here handles 90% of construction PO requirements. For the remaining 10% — complex multi-stage approvals, international procurement, or integration with ERP systems — you may need professional development support or a platform like Procore that handles procurement natively.</p>
`,
  },
  {
    slug: "excel-to-power-automate-migration",
    title: "Excel to Power Automate: Migration Strategies That Actually Work",
    excerpt:
      "Practical strategies for migrating Excel-based construction workflows to Power Automate without disrupting operations.",
    author: "Liam Frazer",
    date: "2026-01-28",
    category: "Power Automate",
    readTimeMinutes: 10,
    keywords: [
      "excel",
      "power automate",
      "migration",
      "construction workflows",
    ],
    content: `
<p>Every construction company has them: critical business processes running on Excel spreadsheets that have grown organically over years. The project tracker that started as a simple list and now has 47 tabs, 200 formulas, and three people who understand how it works. The defect register that gets emailed around weekly with conflicting versions. The budget spreadsheet that takes 30 minutes to open.</p>

<p>Migrating these workflows to <a href="https://affiliate.example.com/power-automate" rel="nofollow sponsored" target="_blank">Power Automate</a> is one of the highest-impact improvements a construction company can make. But doing it wrong can be worse than not doing it at all.</p>

<h2>The Migration Anti-Patterns</h2>

<p>Before we discuss what works, let us acknowledge what does not:</p>

<p><strong>Big Bang Migration:</strong> Attempting to replace a complex Excel workbook with a fully automated system in one go. This fails because you inevitably miss edge cases that the spreadsheet handled through manual intervention. The users revolt, and you end up maintaining two systems.</p>

<p><strong>Exact Replication:</strong> Trying to replicate every formula, every conditional format, and every macro in Power Automate. The goal is not to rebuild Excel in the cloud — it is to achieve the business outcome more efficiently. Many spreadsheet complexities exist only because of limitations in Excel, not because the business actually needs them.</p>

<p><strong>Ignoring the Users:</strong> Building a beautiful automated system without consulting the people who use the spreadsheet daily. They know the workarounds, the edge cases, and the unwritten rules that no documentation captures.</p>

<h2>Strategy 1: The Wrapper Approach</h2>

<p>This is the safest starting point. You keep the Excel spreadsheet as-is but wrap it with Power Automate flows that handle data input and output. The spreadsheet becomes a calculation engine rather than a user interface.</p>

<p>Example: A construction company had a complex cost estimation spreadsheet. Rather than replacing it, we built a Power App for data entry that writes to SharePoint. A Power Automate flow picks up new entries, opens the Excel workbook via the Excel Online connector, writes the data to the input cells, reads the calculated outputs, and stores the results back in SharePoint.</p>

<p>The estimators continued using their trusted formulas. The data entry and output distribution were automated. Everyone was happy.</p>

<h2>Strategy 2: Incremental Column Migration</h2>

<p>For spreadsheets that serve as databases (registers, trackers, logs), migrate one column at a time. Start with the data entry columns — replace manual entry with form submissions that write to SharePoint. Keep the calculation and reporting columns in Excel initially, connected via Power Automate.</p>

<p>Over weeks, migrate calculation logic to Power Automate expressions or calculated columns in SharePoint. Eventually, the Excel file becomes redundant, and you decommission it.</p>

<p>This approach works brilliantly for defect registers, RFI logs, and variation registers — all common construction workflows that start as spreadsheets and should evolve into structured databases.</p>

<h2>Strategy 3: The Parallel Run</h2>

<p>For mission-critical spreadsheets (project budgets, cash flow forecasts), run the old and new systems in parallel for a defined period. The Power Automate system processes data independently, and at the end of each week, you compare outputs. Discrepancies reveal edge cases you missed.</p>

<p>Set a firm deadline for the parallel period — typically 4-6 weeks. Without a deadline, parallel runs become permanent dual maintenance.</p>

<h2>Strategy 4: SharePoint Lists as the Bridge</h2>

<p>SharePoint lists are the natural intermediate step between Excel and full automation. They provide structured data storage, version history, permissions, and views — all things Excel lacks. And Power Automate integrates with SharePoint lists natively.</p>

<p>For many construction workflows, migrating from Excel to SharePoint lists (without any Power Automate flows) is already a massive improvement. Add flows later for approvals, notifications, and document generation.</p>

<p>Tools like <a href="https://affiliate.example.com/monday" rel="nofollow sponsored" target="_blank">Monday.com</a> offer an alternative bridge. Their spreadsheet-like interface feels familiar to Excel users while providing the structured data and automation capabilities that spreadsheets lack. For construction teams resistant to change, Monday.com's familiar grid layout can ease the transition.</p>

<h2>Common Migration Targets in Construction</h2>

<p>Based on hundreds of migrations, these are the spreadsheets that deliver the best ROI when automated:</p>

<ol>
<li><strong>Defect/Snag Lists:</strong> High volume, multiple contributors, needs photo attachments. Perfect for a Power App + SharePoint + Power Automate combination.</li>
<li><strong>Variation Registers:</strong> Complex approval workflows, financial calculations, document generation. Significant time savings from automation.</li>
<li><strong>Safety Inspection Checklists:</strong> Repetitive, time-sensitive, compliance-critical. Mobile Power App for field use plus automated reporting.</li>
<li><strong>Subcontractor Payment Registers:</strong> Multiple approval stages, retention calculations, deadline tracking. Automation prevents missed payments and relationship damage.</li>
<li><strong>Equipment/Plant Registers:</strong> Maintenance schedules, allocation tracking, cost allocation. Flows for automated maintenance reminders and utilisation reporting.</li>
</ol>

<p>For companies managing multiple projects, <a href="https://affiliate.example.com/procore" rel="nofollow sponsored" target="_blank">Procore</a> and <a href="https://affiliate.example.com/buildertrend" rel="nofollow sponsored" target="_blank">Buildertrend</a> handle many of these workflows out of the box. But for companies that need flexibility or are not ready for a full platform commitment, the Excel-to-Power Automate migration path remains the most practical approach.</p>

<h2>Tips for Success</h2>

<p>Document everything in the current spreadsheet before touching it. Screenshot every tab, note every formula, and interview every user. You will be glad you did when you hit an edge case three months into the migration.</p>

<p>Start with the spreadsheet that causes the most pain, not the one that seems easiest. Quick wins build momentum, and the most painful spreadsheet generates the most enthusiasm when it gets fixed.</p>

<p>Budget for training. The best automation system in the world fails if people do not know how to use it. Plan for hands-on training sessions, quick reference guides, and a support channel in Teams where users can ask questions.</p>
`,
  },
  {
    slug: "construction-safety-automation-microsoft-365",
    title: "Construction Safety Automation with Microsoft 365",
    excerpt:
      "How to build a comprehensive safety management system using Microsoft 365 tools and Power Automate.",
    author: "Liam Frazer",
    date: "2026-01-20",
    category: "Guides",
    readTimeMinutes: 10,
    keywords: [
      "construction safety",
      "microsoft 365",
      "safety automation",
      "compliance",
    ],
    content: `
<p>Safety is non-negotiable in construction. Yet the systems most companies use to manage safety are stuck in the past — paper forms, filing cabinets, and reactive responses to incidents that should have been prevented. <a href="https://affiliate.example.com/power-automate" rel="nofollow sponsored" target="_blank">Microsoft Power Automate</a>, combined with the broader Microsoft 365 ecosystem, provides the foundation for a proactive, automated safety management system.</p>

<p>This article outlines a complete safety automation framework built on tools that most construction companies already have.</p>

<h2>The Safety Automation Stack</h2>

<p>The system uses five Microsoft 365 components:</p>

<ul>
<li><strong>Power Apps:</strong> Mobile-first forms for field data capture (inspections, incidents, observations)</li>
<li><strong>SharePoint:</strong> Centralised document and data storage with version control and permissions</li>
<li><strong>Power Automate:</strong> Workflow automation for notifications, escalations, and document generation</li>
<li><strong>Teams:</strong> Communication hub for safety alerts and team collaboration</li>
<li><strong>Power BI:</strong> Analytics dashboards for safety KPIs and trend analysis</li>
</ul>

<h2>Module 1: Site Safety Inspections</h2>

<p>Replace paper checklists with a Power App that guides inspectors through a structured safety audit. The app should include categorised inspection items (housekeeping, PPE, scaffolding, electrical, excavations), a severity rating for each finding, mandatory photo capture for any non-compliance, GPS location stamping, and digital signature for the inspector.</p>

<p>When the inspection is submitted, a Power Automate flow processes the results. Critical findings trigger immediate notifications to the site manager and safety manager via Teams. Non-critical findings are logged in SharePoint with a corrective action due date. A weekly summary flow compiles all inspections across all sites into a management report.</p>

<p>For companies wanting a dedicated safety inspection platform, <a href="https://affiliate.example.com/fieldwire" rel="nofollow sponsored" target="_blank">Fieldwire</a> offers construction-specific safety features. But for organisations standardised on Microsoft 365, the Power Platform approach provides equivalent functionality with tighter integration.</p>

<h2>Module 2: Incident Reporting and Response</h2>

<p>When an incident occurs, every second counts. The incident reporting Power App is designed for speed: large buttons, minimal required fields for initial report, and the ability to add details later. The initial report captures: what happened (free text), severity (near miss / first aid / medical treatment / lost time / fatality), location, time, and people involved.</p>

<p>The Power Automate flow triggers a cascading notification chain based on severity. Near misses go to the site safety committee. First aid incidents notify the project manager and safety manager. Medical treatment incidents escalate to the construction manager and trigger a preliminary investigation template. Lost time injuries notify the director and generate regulatory notification drafts for WorkSafe.</p>

<p>Each incident creates a case in SharePoint with a unique reference number, investigation timeline, and corrective action register. Follow-up flows send reminders when investigation milestones are due and escalate if deadlines are missed.</p>

<h2>Module 3: Permits to Work</h2>

<p>High-risk activities — hot work, confined space entry, working at heights, live electrical work — require formal permits. Paper-based permit systems are prone to errors and difficult to audit.</p>

<p>A digital permit system built on Power Apps and Power Automate ensures that permits cannot be issued without all prerequisite checks being completed. The flow verifies that the requesting worker has current competency records (stored in SharePoint), that a Job Safety Analysis has been completed and approved, that the relevant supervisor has signed off, and that the permit has a defined time window.</p>

<p>Active permits are displayed on a Power BI dashboard visible on the site office screen. When a permit expires, the flow automatically notifies all parties and closes the permit. This prevents the common issue of permits remaining "open" indefinitely.</p>

<h2>Module 4: Safety Training and Induction</h2>

<p>Every worker entering a construction site needs a site-specific induction. Managing induction records manually — tracking who has been inducted, when their induction expires, and whether they have completed required training modules — is an administrative burden.</p>

<p>Automate the induction process by creating an online induction module in Microsoft Forms or a Power App. When a worker completes the induction, a flow records the completion in SharePoint, generates an induction card (PDF with photo, name, company, and expiry date), and adds the worker to the site access register.</p>

<p>A scheduled flow runs daily to check for expiring inductions and training certifications. Workers and their supervisors receive advance notice: 30 days, 14 days, and 7 days before expiry. This eliminates the compliance gap where workers continue on site with expired credentials.</p>

<h2>Module 5: Safety Analytics</h2>

<p>Data without analysis is just noise. Connect all the safety modules to a Power BI dashboard that displays lead and lag indicators. Lead indicators include inspections completed versus target, hazard observations reported, training compliance percentage, and permit close-out rate. Lag indicators include incident frequency rate, severity rate, lost time injury frequency rate, and average days to close corrective actions.</p>

<p>The dashboard should show trends over time and allow filtering by project, contractor, and incident type. This visibility transforms safety management from reactive (investigating after incidents) to proactive (identifying patterns before incidents occur).</p>

<h2>Implementation Approach</h2>

<p>Do not try to build all five modules at once. Start with incident reporting — it is the highest-value module and creates immediate visibility. Add inspections next, then permits, training, and analytics.</p>

<p>Each module should be deployable within 2-4 weeks. The complete system takes 3-6 months to implement fully, including user training and process refinement.</p>

<p>For larger construction companies managing safety across many sites, platforms like <a href="https://affiliate.example.com/procore" rel="nofollow sponsored" target="_blank">Procore</a> offer integrated safety modules with pre-built templates. For companies in the 50-200 employee range, the Microsoft 365 approach delivers comparable functionality at a significantly lower cost, using tools the team already knows.</p>
`,
  },
];
