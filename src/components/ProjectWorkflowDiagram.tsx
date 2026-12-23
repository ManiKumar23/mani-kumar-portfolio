import { useState } from 'react';
import {
  ArrowRight,
  Bot,
  Database,
  FileSpreadsheet,
  GitBranch,
  Globe,
  Layers,
  MessageSquareText,
  Settings2,
  Webhook,
  Workflow,
} from 'lucide-react';

interface WorkflowStep {
  id: string;
  label: string;
  shortLabel: string;
  detail: string;
  icon: typeof Globe;
}

const JHR_STEPS: WorkflowStep[] = [
  {
    id: 'website',
    label: 'Website & Enquiry',
    shortLabel: 'JHR Website',
    detail:
      'Customers browse the JHR Chocolate product catalogue, open the AI support chat, or submit a contact enquiry directly from the website.',
    icon: Globe,
  },
  {
    id: 'webhook',
    label: 'Webhook Trigger',
    shortLabel: 'Webhook',
    detail:
      'Form submissions and chat messages send structured JSON payloads via webhooks into the n8n automation workflow.',
    icon: Webhook,
  },
  {
    id: 'n8n-agent',
    label: 'n8n AI Agent',
    shortLabel: 'n8n Agent',
    detail:
      'An n8n workflow orchestrates the AI agent, routing customer support questions and enquiry automation steps.',
    icon: Bot,
  },
  {
    id: 'pinecone',
    label: 'Pinecone Assistant',
    shortLabel: 'RAG Base',
    detail:
      'Retrieves product catalog details, offers, and business information through RAG-based knowledge retrieval.',
    icon: Database,
  },
  {
    id: 'sheets',
    label: 'Google Sheets Sync',
    shortLabel: 'Sheets',
    detail:
      'Records incoming customer enquiries and contact details cleanly into Google Sheets for easy follow-up.',
    icon: FileSpreadsheet,
  },
  {
    id: 'reply',
    label: 'Customer Response',
    shortLabel: 'Response',
    detail:
      'Returns grounded product and offer responses back to the website chat interface in a smooth automated loop.',
    icon: MessageSquareText,
  },
];

const SERVICENOW_STEPS: WorkflowStep[] = [
  {
    id: 'catalog',
    label: 'Service Catalog & Record Producer',
    shortLabel: 'Catalog',
    detail:
      'Practiced Employee Onboarding requests, catalog variables, and record producer concepts for structured intake.',
    icon: Layers,
  },
  {
    id: 'flow',
    label: 'Flow Designer & Approvals',
    shortLabel: 'Flow Designer',
    detail:
      'Built automated routing and approval workflows in a Personal Developer Instance using Flow Designer.',
    icon: Workflow,
  },
  {
    id: 'itsm',
    label: 'Incident, Problem & Change',
    shortLabel: 'Core ITSM',
    detail:
      'Explored core IT Service Management lifecycles across Incident Management, Problem Management, and Change Management.',
    icon: GitBranch,
  },
  {
    id: 'scripts',
    label: 'Business Rules & Client Scripts',
    shortLabel: 'Scripting',
    detail:
      'Practiced server-side Business Rules, client-side validation with Client Scripts, and reusable Script Include patterns.',
    icon: Settings2,
  },
  {
    id: 'rest',
    label: 'REST API Integration Practice',
    shortLabel: 'REST APIs',
    detail:
      'Practiced connecting ServiceNow records with external systems using REST API integration concepts.',
    icon: Webhook,
  },
];

interface ProjectWorkflowDiagramProps {
  projectId: 'jhr-chocolate' | 'servicenow-itsm';
  backdropSrc: string;
  backdropAlt: string;
}

export function ProjectWorkflowDiagram({
  projectId,
  backdropSrc,
  backdropAlt,
}: ProjectWorkflowDiagramProps) {
  const steps = projectId === 'jhr-chocolate' ? JHR_STEPS : SERVICENOW_STEPS;
  const [activeStepId, setActiveStepId] = useState(steps[0].id);
  const [imgFailed, setImgFailed] = useState(false);

  const activeStep = steps.find((step) => step.id === activeStepId) ?? steps[0];
  const diagramHeading =
    projectId === 'jhr-chocolate'
      ? 'Automation Workflow Architecture'
      : 'PDI ITSM Practice Flow';

  return (
    <div className="relative rounded-2xl overflow-hidden border border-[#A5AEC2]/15 bg-[#0C1222]">
      {!imgFailed ? (
        <img
          src={backdropSrc}
          alt={backdropAlt}
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="absolute inset-0 w-full h-full object-cover opacity-35"
        />
      ) : (
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(circle_at_25%_25%,rgba(121,87,255,0.22),transparent_60%),radial-gradient(circle_at_80%_75%,rgba(53,197,255,0.16),transparent_60%),#0C1222]"
        />
      )}

      {/* Contrast scrim */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-[#080B16]/72 via-[#0C1222]/82 to-[#080B16]/94"
      />

      <div className="relative z-10 p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
          <p className="font-mono text-xs text-[#35C5FF] tracking-wide">
            {diagramHeading}
          </p>
          <p className="text-xs text-[#A5AEC2]">
            Select a step to inspect
          </p>
        </div>

        {/* Interactive Node Flow */}
        <div className="flex flex-wrap items-center gap-2 sm:gap-2.5">
          {steps.map((step, index) => {
            const Icon = step.icon;
            const isActive = step.id === activeStepId;
            return (
              <div key={step.id} className="flex items-center gap-2 sm:gap-2.5">
                <button
                  type="button"
                  onClick={() => setActiveStepId(step.id)}
                  aria-pressed={isActive}
                  className={`inline-flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-medium transition-all whitespace-nowrap shrink-0 border ${
                    isActive
                      ? 'bg-[#7957FF]/28 border-[#7957FF] text-[#F5F7FF] shadow-[0_0_20px_-6px_rgba(121,87,255,0.75)]'
                      : 'bg-[#131C32]/85 border-[#A5AEC2]/18 text-[#A5AEC2] hover:text-[#F5F7FF] hover:border-[#35C5FF]/45'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5 shrink-0" />
                  <span>{step.shortLabel}</span>
                </button>
                {index < steps.length - 1 && (
                  <ArrowRight
                    aria-hidden="true"
                    className="w-3.5 h-3.5 text-[#A5AEC2]/45 shrink-0 hidden sm:block"
                  />
                )}
              </div>
            );
          })}
        </div>

        {/* Selected Node Details */}
        <div className="mt-5 pt-4 border-t border-[#A5AEC2]/12 flex items-start gap-3">
          <div className="w-8 h-8 rounded-lg bg-[#318BFF]/16 border border-[#318BFF]/30 flex items-center justify-center text-[#35C5FF] shrink-0 mt-0.5">
            <activeStep.icon className="w-4 h-4" />
          </div>
          <div>
            <p className="font-display text-sm font-semibold text-[#F5F7FF] mb-0.5">
              {activeStep.label}
            </p>
            <p className="text-xs sm:text-sm leading-[1.6] text-[#A5AEC2]">
              {activeStep.detail}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
