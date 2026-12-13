import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";

function PartTimeStack() {
  return (
    <div className="rounded-2xl border border-[#27272A] bg-[#0F0F11] p-4 sm:p-5">
      <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.24em] text-[#71717A] mb-4">
        <span className="h-2 w-2 rounded-full bg-cyan-400" />
        Tech Stack
      </div>
      <div className="space-y-3 text-sm">
        <div className="rounded-xl border border-[#27272A] bg-[#18181B] px-3 py-2 text-[#D4D4D8]">Oracle · Teradata · Alation</div>
        <div className="flex justify-center text-[#71717A]">↓</div>
        <div className="rounded-xl border border-cyan-500/30 bg-cyan-500/10 px-3 py-2 text-cyan-200">Metadata libraries · Spring Boot REST API</div>
        <div className="flex justify-center text-[#71717A]">↓</div>
        <div className="rounded-xl border border-cyan-500/30 bg-cyan-500/10 px-3 py-2 text-cyan-200">Python MCP server (FastMCP)</div>
        <div className="flex justify-center text-[#71717A]">↓</div>
        <div className="rounded-xl border border-[#27272A] bg-[#18181B] px-3 py-2 text-[#D4D4D8]">Azure AI Foundry · AI tools</div>
        <div className="rounded-xl border border-[#27272A] bg-[#121216] px-3 py-2 text-[#A1A1AA]">Deploy: Red Hat OpenShift · Helm · Jenkins CI/CD</div>
      </div>
    </div>
  );
}

function PNCVisual() {
  return (
    <div className="rounded-2xl border border-[#27272A] bg-[#0F0F11] p-4 sm:p-5">
      <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.24em] text-[#71717A] mb-4">
        <span className="h-2 w-2 rounded-full bg-cyan-400" />
        Workflow
      </div>
      <div className="space-y-3">
        <div className="rounded-xl border border-[#27272A] bg-[#18181B] px-3 py-2 text-sm text-[#D4D4D8]">Jira API</div>
        <div className="rounded-xl border border-[#27272A] bg-[#18181B] px-3 py-2 text-sm text-[#D4D4D8]">Bitbucket API</div>
        <div className="flex items-center justify-center text-[#71717A]">↳</div>
        <div className="rounded-xl border border-cyan-500/30 bg-cyan-500/10 px-3 py-2 text-sm text-cyan-200">Azure AI Foundry</div>
        <div className="rounded-xl border border-[#27272A] bg-[#18181B] px-3 py-2 text-sm text-[#D4D4D8]">ServiceNow</div>
      </div>
    </div>
  );
}

function SherwinVisual() {
  return (
    <div className="rounded-2xl border border-[#27272A] bg-[#0F0F11] p-4 sm:p-5">
      <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.24em] text-[#71717A] mb-4">
        <span className="h-2 w-2 rounded-full bg-violet-400" />
        Pipeline
      </div>
      <div className="space-y-3">
        <div className="rounded-xl border border-[#27272A] bg-[#18181B] px-3 py-2 text-sm text-[#D4D4D8]">Business Request</div>
        <div className="flex items-center justify-center text-[#71717A]">↓</div>
        <div className="rounded-xl border border-violet-500/30 bg-violet-500/10 px-3 py-2 text-sm text-violet-200">Copilot Studio</div>
        <div className="flex items-center justify-center text-[#71717A]">↓</div>
        <div className="rounded-xl border border-[#27272A] bg-[#18181B] px-3 py-2 text-sm text-[#D4D4D8]">Cost Forecast Model</div>
        <div className="flex items-center justify-center text-[#71717A]">↓</div>
        <div className="rounded-xl border border-[#27272A] bg-[#18181B] px-3 py-2 text-sm text-[#D4D4D8]">AI Governance</div>
      </div>
    </div>
  );
}

function TableauVisual() {
  return (
    <div className="rounded-2xl border border-[#27272A] bg-[#0F0F11] p-4 sm:p-5">
      <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.24em] text-[#71717A] mb-4">
        <span className="h-2 w-2 rounded-full bg-emerald-400" />
        Archive Flow
      </div>
      <div className="space-y-3">
        <div className="rounded-xl border border-[#27272A] bg-[#18181B] px-3 py-2 text-sm text-[#D4D4D8]">Tableau Server</div>
        <div className="flex items-center justify-center text-[#71717A]">↓</div>
        <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-3 py-2 text-sm text-emerald-200">Expiration Check</div>
        <div className="flex items-center justify-center text-[#71717A]">↓</div>
        <div className="rounded-xl border border-[#27272A] bg-[#18181B] px-3 py-2 text-sm text-[#D4D4D8]">Python Automation</div>
        <div className="flex items-center justify-center text-[#71717A]">↓</div>
        <div className="rounded-xl border border-[#27272A] bg-[#18181B] px-3 py-2 text-sm text-[#D4D4D8]">Bitbucket Backup</div>
      </div>
    </div>
  );
}

function HiveIcebergVisual() {
  return (
    <div className="rounded-2xl border border-[#27272A] bg-[#0F0F11] p-4 sm:p-5">
      <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.24em] text-[#71717A] mb-4">
        <span className="h-2 w-2 rounded-full bg-cyan-400" />
        Architecture
      </div>

      <div className="space-y-2 text-sm">
        <div className="rounded-xl border border-[#27272A] bg-[#18181B] px-3 py-2 text-[#D4D4D8]">Legacy Hive SQL</div>
        <div className="flex justify-center text-[#71717A]">↓</div>
        <div className="rounded-xl border border-cyan-500/30 bg-cyan-500/10 px-3 py-2 text-cyan-200">Java 21 Engine</div>
        <div className="flex justify-center text-[#71717A]">↓</div>
        <div className="rounded-xl border border-[#27272A] bg-[#18181B] px-3 py-2 text-[#D4D4D8]">Azure AI Foundry</div>
        <div className="flex justify-center text-[#71717A]">↓</div>
        <div className="rounded-xl border border-[#27272A] bg-[#18181B] px-3 py-2 text-[#D4D4D8]">Spark SQL Conversion</div>
        <div className="flex justify-center text-[#71717A]">↓</div>
        <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-3 py-2 text-emerald-200">Iceberg Output</div>

        <div className="pt-3">
          <div className="mb-2 flex items-center justify-center text-[#71717A] text-xs uppercase tracking-[0.18em]">Parallel capability</div>
          <div className="flex items-center justify-center gap-2 text-[#D4D4D8]">
            <span className="rounded-lg border border-[#27272A] bg-[#18181B] px-2 py-1">Table Lineage</span>
            <span className="text-[#71717A]">↗</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function PNCLogo({ className }: { className?: string }) {
  return (
    <div className={`${className} flex items-center justify-center bg-white dark:bg-white rounded-lg p-2 border border-zinc-200`}>
      <Image
        src="/PNC.png"
        alt="PNC Financial Services"
        width={48}
        height={48}
        className="object-contain"
      />
    </div>
  );
}

function SherwinWilliamsLogo({ className }: { className?: string }) {
  return (
    <div className={`${className} flex items-center justify-center bg-white dark:bg-white rounded-lg p-2 border border-zinc-200`}>
      <Image
        src="/Sherwin.jpg"
        alt="Sherwin-Williams"
        width={48}
        height={48}
        className="object-contain"
      />
    </div>
  );
}

function PaulasChoiceLogo({ className }: { className?: string }) {
  return (
    <div className={`${className} flex items-center justify-center bg-white dark:bg-white rounded-lg p-2 border border-zinc-200`}>
      <Image
        src="/Paulas Chocie.png"
        alt="Paula's Choice"
        width={48}
        height={48}
        className="object-contain"
      />
    </div>
  );
}

export function Experience() {
  return (
    <section id="experience" className="py-16 lg:py-20 px-6 sm:px-8 lg:px-12">
      <div className="max-w-[1200px] mx-auto">
        <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4 tracking-[-0.02em]">
          Experience
        </h2>
        <p className="text-[#A1A1AA] mb-12 max-w-2xl">
          Enterprise internships and automation work that became real engineering systems, not just analysis work.
        </p>
        <div className="space-y-6">
          <div className="overflow-hidden rounded-3xl border border-[#27272A] bg-gradient-to-br from-[#18181B] via-[#151519] to-[#0F0F11] p-6 md:p-8">
            <div className="space-y-5">
              <div className="flex items-start gap-4">
                <PNCLogo className="w-12 h-12 flex-shrink-0" />
                <div className="flex-1">
                  <p className="text-sm font-medium uppercase tracking-[0.24em] text-[#71717A] mb-1">PNC Financial Services</p>
                  <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2">
                    <h3 className="text-xl font-semibold text-white tracking-[-0.01em]">Backend Software Engineer (Part-Time)</h3>
                    <div className="text-sm text-[#71717A] whitespace-nowrap">Sep 2026 – Present</div>
                  </div>
                  <p className="mt-1 text-sm text-[#A1A1AA]">Part-time since Sep 2026, same team and manager as my summer 2026 internship</p>
                </div>
              </div>

              <ul className="space-y-3 max-w-3xl">
                {[
                  'Built reusable enterprise metadata discovery libraries for Oracle, Teradata, and Alation, covering metadata retrieval, schema exploration, relationship discovery, and DDL extraction.',
                  'Built a Spring Boot REST API that exposes Oracle metadata through a canonical contract, with normalized table relationships, key constraints, and indexes.',
                  'Built a Python MCP server (FastMCP) connecting Azure AI Foundry to four database platforms (Oracle, Teradata, Impala, MongoDB) as a shared, governed access layer for PNC\'s AI tools.',
                  'Implemented database integration components (Oracle JDBC, Teradata, SQLAlchemy) with connection pooling and schema introspection.',
                  'Built a Java 21 Spring Boot metadata API with JWT/OAuth2 security, deployed to Red Hat OpenShift using Helm and Jenkins CI/CD.',
                ].map((bullet) => (
                  <li key={bullet} className="flex gap-3 text-[#A1A1AA] leading-relaxed">
                    <span className="mt-[0.6em] h-1.5 w-1.5 flex-shrink-0 rounded-full bg-cyan-400" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-2">
                {['Java', 'Spring Boot', 'Python', 'Oracle', 'Teradata', 'Alation', 'MCP', 'FastMCP'].map((tag) => (
                  <span key={tag} className="rounded-full border border-[#27272A] bg-[#121216] px-3 py-1 text-sm text-[#D4D4D8]">
                    {tag}
                  </span>
                ))}
              </div>

              <PartTimeStack />
            </div>
          </div>

          <div className="overflow-hidden rounded-3xl border border-[#27272A] bg-gradient-to-br from-[#18181B] via-[#151519] to-[#0F0F11] p-6 md:p-8">
            <div className="flex flex-col gap-6 lg:grid lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
              <div className="space-y-5">
                <div className="flex items-start gap-4">
                  <PNCLogo className="w-12 h-12 flex-shrink-0" />
                  <div>
                    <p className="text-sm font-medium uppercase tracking-[0.24em] text-[#71717A] mb-1">PNC Financial Services</p>
                    <h3 className="text-xl font-semibold text-white tracking-[-0.01em]">Technology Analyst Intern</h3>
                  </div>
                </div>

                <div>
                  <h4 className="text-2xl font-semibold text-white mb-1 tracking-[-0.02em]">Hive-to-Iceberg Migration Engine</h4>
                  <p className="mb-3 text-xs font-medium uppercase tracking-[0.2em] text-[#A1A1AA]">PNC project • AI-powered Hive-to-Iceberg migration</p>
                  <p className="text-[#A1A1AA] leading-relaxed max-w-2xl">
                    Avoided a $2M vendor migration quote by developing a Java 21 code conversion engine that migrated legacy Hive workloads to Iceberg-compatible Spark SQL using Azure AI Foundry.
                  </p>
                  <p className="mt-3 text-sm text-[#A1A1AA] max-w-2xl">Supported PNC&apos;s First Bank conversion.</p>
                </div>

                <div className="flex flex-wrap gap-2">
                  {['Java 21', 'Azure AI Foundry', 'Spark SQL', 'Apache Iceberg', 'Table Lineage'].map((tag) => (
                    <span key={tag} className="rounded-full border border-[#27272A] bg-[#121216] px-3 py-1 text-sm text-[#D4D4D8]">
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap gap-3">
                  {[
                    { label: '$2M', value: 'vendor migration quote avoided' },
                    { label: 'Java 21', value: 'conversion engine' },
                    { label: 'Automated', value: 'lineage extraction' },
                  ].map((metric) => (
                    <div key={metric.label} className="rounded-full border border-[#27272A] bg-[#121216] px-3 py-2 text-sm text-[#E4E4E7]">
                      <span className="font-medium text-white">{metric.label}</span>
                      <span className="ml-2 text-[#71717A]">{metric.value}</span>
                    </div>
                  ))}
                </div>

                <Link
                  href="/projects/pnc-hive-iceberg-migration"
                  className="inline-flex items-center gap-2 text-sm font-medium text-white hover:text-[#A1A1AA] transition-all duration-200"
                >
                  View case study
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>

              <HiveIcebergVisual />
            </div>
          </div>

          <div className="overflow-hidden rounded-3xl border border-[#27272A] bg-gradient-to-br from-[#18181B] via-[#151519] to-[#0F0F11] p-6 md:p-8">
            <div className="flex flex-col gap-6 lg:grid lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
              <div className="space-y-5">
                <div className="flex items-start gap-4">
                  <PNCLogo className="w-12 h-12 flex-shrink-0" />
                  <div>
                    <p className="text-sm font-medium uppercase tracking-[0.24em] text-[#71717A] mb-1">PNC Financial Services</p>
                    <h3 className="text-xl font-semibold text-white tracking-[-0.01em]">Technology Analyst Intern</h3>
                  </div>
                </div>

                <div>
                  <h4 className="text-2xl font-semibold text-white mb-3 tracking-[-0.02em]">Enterprise AI Change Request Automation</h4>
                  <p className="text-[#A1A1AA] leading-relaxed max-w-2xl">
                    Reduced CR report preparation time by over 90% (from 1+ hour to under 5 minutes) by designing an LLM-powered workflow integrating Jira, Bitbucket, and Azure AI Foundry.
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  {['Jira', 'Bitbucket', 'Azure AI Foundry', 'ServiceNow'].map((tag) => (
                    <span key={tag} className="rounded-full border border-[#27272A] bg-[#121216] px-3 py-1 text-sm text-[#D4D4D8]">
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap gap-3">
                  {[
                    { label: '90% Faster', value: 'report prep' },
                    { label: '1+ Hour → <5 Minutes', value: 'workflow' },
                    { label: 'Azure AI Foundry', value: 'LLM system' },
                  ].map((metric) => (
                    <div key={metric.label} className="rounded-full border border-[#27272A] bg-[#121216] px-3 py-2 text-sm text-[#E4E4E7]">
                      <span className="font-medium text-white">{metric.label}</span>
                      <span className="ml-2 text-[#71717A]">{metric.value}</span>
                    </div>
                  ))}
                </div>

                <Link
                  href="/projects/pnc-ai-cr-automation"
                  className="inline-flex items-center gap-2 text-sm font-medium text-white hover:text-[#A1A1AA] transition-all duration-200"
                >
                  View case study
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>

              <PNCVisual />
            </div>
          </div>

          <div className="overflow-hidden rounded-3xl border border-[#27272A] bg-gradient-to-br from-[#18181B] via-[#151519] to-[#0F0F11] p-6 md:p-8">
            <div className="flex flex-col gap-6 lg:grid lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
              <div className="space-y-5">
                <div className="flex items-start gap-4">
                  <PNCLogo className="w-12 h-12 flex-shrink-0" />
                  <div>
                    <p className="text-sm font-medium uppercase tracking-[0.24em] text-[#71717A] mb-1">PNC Financial Services</p>
                    <h3 className="text-xl font-semibold text-white tracking-[-0.01em]">Technology Analyst Intern</h3>
                  </div>
                </div>

                <div>
                  <h4 className="text-2xl font-semibold text-white mb-3 tracking-[-0.02em]">Autonomous Tableau Dashboard Archival Pipeline</h4>
                  <p className="text-[#A1A1AA] leading-relaxed max-w-2xl">
                    Cut Tableau dashboard archival time by 90% (from 20 minutes to 2 minutes) by designing an autonomous data pipeline that archived dashboards to Bitbucket before expiration while preserving version-controlled backups.
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  {['Tableau', 'Bitbucket', 'Python', 'Automation'].map((tag) => (
                    <span key={tag} className="rounded-full border border-[#27272A] bg-[#121216] px-3 py-1 text-sm text-[#D4D4D8]">
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap gap-3">
                  {[
                    { label: '90% Faster', value: 'archival' },
                    { label: '20 Minutes → 2 Minutes', value: 'backup flow' },
                    { label: 'Version-Controlled', value: 'retention' },
                  ].map((metric) => (
                    <div key={metric.label} className="rounded-full border border-[#27272A] bg-[#121216] px-3 py-2 text-sm text-[#E4E4E7]">
                      <span className="font-medium text-white">{metric.label}</span>
                      <span className="ml-2 text-[#71717A]">{metric.value}</span>
                    </div>
                  ))}
                </div>

                <Link
                  href="/projects/pnc-tableau-archival"
                  className="inline-flex items-center gap-2 text-sm font-medium text-white hover:text-[#A1A1AA] transition-all duration-200"
                >
                  View case study
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>

              <TableauVisual />
            </div>
          </div>

          <div className="overflow-hidden rounded-3xl border border-[#27272A] bg-gradient-to-br from-[#18181B] via-[#151519] to-[#0F0F11] p-6 md:p-8">
            <div className="flex flex-col gap-6 lg:grid lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
              <div className="space-y-5">
                <div className="flex items-start gap-4">
                  <SherwinWilliamsLogo className="w-12 h-12 flex-shrink-0" />
                  <div>
                    <p className="text-sm font-medium uppercase tracking-[0.24em] text-[#71717A] mb-1">Sherwin-Williams</p>
                    <h3 className="text-xl font-semibold text-white tracking-[-0.01em]">AI Governance Intern</h3>
                  </div>
                </div>

                <div>
                  <h4 className="text-2xl font-semibold text-white mb-3 tracking-[-0.02em]">GenAI Cost Forecasting Platform</h4>
                  <p className="text-[#A1A1AA] leading-relaxed max-w-2xl">
                    Reduced AI proposal evaluation time by 50% by building a predictive GenAI cost-modeling application using Copilot and Azure AI, while also improving AI cost-reporting accuracy through automated tagging and governance frameworks.
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  {['Copilot Studio', 'Power BI', 'Azure', 'Cost Modeling'].map((tag) => (
                    <span key={tag} className="rounded-full border border-[#27272A] bg-[#121216] px-3 py-1 text-sm text-[#D4D4D8]">
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap gap-3">
                  {[
                    { label: '50% Faster Approvals', value: 'approval cycles' },
                    { label: '64,000+ Employees', value: 'reach' },
                    { label: 'Enterprise Deployment', value: 'adopted' },
                  ].map((metric) => (
                    <div key={metric.label} className="rounded-full border border-[#27272A] bg-[#121216] px-3 py-2 text-sm text-[#E4E4E7]">
                      <span className="font-medium text-white">{metric.label}</span>
                      <span className="ml-2 text-[#71717A]">{metric.value}</span>
                    </div>
                  ))}
                </div>

                <Link
                  href="/projects/sherwin-williams"
                  className="inline-flex items-center gap-2 text-sm font-medium text-white hover:text-[#A1A1AA] transition-all duration-200"
                >
                  View case study
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>

              <SherwinVisual />
            </div>
          </div>

          <div className="p-6 bg-[#18181B] rounded-2xl border border-[#27272A]">
            <div className="flex items-start gap-4 mb-4">
              <div className="w-12 h-12 flex-shrink-0 rounded-lg border border-[#27272A] bg-[#121216] flex items-center justify-center text-[#A1A1AA] text-xs font-medium uppercase tracking-[0.18em]">
                CWRU
              </div>
              <div className="flex-1">
                <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2">
                  <h3 className="text-lg font-semibold text-white tracking-[-0.01em]">
                    Conduct Review Board — Board Member
                  </h3>
                  <div className="text-sm text-[#71717A] whitespace-nowrap">Nov 2024 – Present</div>
                </div>
              </div>
            </div>

            <ul className="space-y-2">
              <li className="text-sm text-[#A1A1AA]">
                Reviewed academic and conduct cases with faculty to uphold university standards.
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
