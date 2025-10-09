"use client"

import type { StepCardProps } from "@/components/steps/steps-card"

/**
 * Dados das etapas do processo de desenvolvimento
 * Cada objeto representa uma etapa do processo
 */
export const stepsData: Omit<StepCardProps, "stepNumber" | "className" | "isActive" | "isCompleted" | "style">[] = [
  { // ALTERAR TUDO
    id: "definition",
    title: "Definição de objetivos e escopo",
    description:
      "Mapeamos as necessidades do seu negócio e definimos como o agente de IA será aplicado — seja em atendimento, organização de documentos ou automação de processos internos.",
    iconName: "Lightbulb",
    variant: "primary",
    background: <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent opacity-60" />,
  },
  {
    id: "data-collection",
    title: "Coleta de informações",
    description: "Organizamos FAQs, documentos, planilhas e dados relevantes que o agente vai usar para responder e executar tarefas corretamente.",
    iconName: "FileSearch",
    variant: "secondary",
    background: <div className="absolute inset-0 bg-gradient-to-br from-secondary/10 to-transparent opacity-60" />,
  },
  {
    id: "prototyping-validation",
    title: "Protótipo e validação",
    description: "Apresentamos fluxos iniciais para validação com você, ajustando tom de voz, regras e funcionamento antes de seguir para a implantação.",
    iconName: "LayoutDashboard",
    variant: "primary",
    background: <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent opacity-60" />,
  },
  {
    id: "data-modeling",
    title: "Modelagem de dados e conhecimento",
    description: "Estruturamos as fontes de informação e aplicamos regras de negócio para que o agente responda com precisão e segurança.",
    iconName: "Database",
    variant: "secondary",
    background: <div className="absolute inset-0 bg-gradient-to-br from-secondary/10 to-transparent opacity-60" />,
  },
  {
    id: "technical-development",
    title: "Desenvolvimento técnico & integrações",
    description: "Conectamos o agente aos sistemas escolhidos (CRM, planilhas, APIs, WhatsApp, site, etc.), garantindo que ele esteja pronto para operar.",
    iconName: "Code2",
    variant: "primary",
    background: <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent opacity-60" />,
  },
  {
    id: "testing-adjustments",
    title: "Testes e ajustes",
    description: "Simulamos cenários reais, corrigimos inconsistências e garantimos que o agente esteja funcionando de forma estável antes da publicação.",
    iconName: "Bug",
    variant: "secondary",
    background: <div className="absolute inset-0 bg-gradient-to-br from-secondary/10 to-transparent opacity-60" />,
  },
  {
    id: "launch-training",
    title: "Publicação, treinamento e manutenção",
    description: "Colocamos o agente em produção, treinamos sua equipe para usá-lo e oferecemos suporte contínuo para manutenção e correções — sem custos extras além do valor já contratado.",
    iconName: "Rocket",
    variant: "primary",
    background: <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent opacity-60" />,
  },
]