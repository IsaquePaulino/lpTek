import {
  Layers,
  Repeat,
  Gauge,
  LockKeyhole,
  Cloud,
  Wrench,
  Rocket,
  BarChart3,
} from "lucide-react"
import type { ReactNode } from "react"

export interface BenefitData {
  title: string
  description: string
  icon: ReactNode
  variant: "primary" | "secondary"
}

export const benefits: BenefitData[] = [
  {
    title: "Centralize tudo em um só lugar",
    description:
      "O agente reúne dados de clientes, documentos e dúvidas em um ponto único, garantindo agilidade e consistência no atendimento e nos processos internos.",
    icon: <Layers className="h-8 w-8" />,
    variant: "primary",
  },
  {
    title: "Converse como se fosse humano",
    description:
      "Compreende contexto, mantém histórico e conduz clientes ou colaboradores em jornadas fluidas e personalizadas.",
    icon: <Repeat className="h-8 w-8" />,
    variant: "secondary",
  },
  {
    title: "Ganhe produtividade automaticamente",
    description:
      "Deixe o agente cuidar de perguntas frequentes, agendamentos, consultas de estoque ou leitura de documentos, liberando sua equipe para tarefas estratégicas.",
    icon: <Gauge className="h-8 w-8" />,
    variant: "primary",
  },
  {
    title: "Segurança em cada resposta",
    description:
      "O agente segue regras definidas pelo seu negócio e mantém os dados sempre protegidos, garantindo precisão e confiança nas interações.",
    icon: <LockKeyhole className="h-8 w-8" />,
    variant: "secondary",
  },
  {
    title: "Flexível e fácil de adaptar",
    description:
      "Atualize fluxos, mensagens ou regras de automação sem dor de cabeça. O agente é desenhado para se ajustar às mudanças do seu negócio.",
    icon: <Wrench className="h-8 w-8" />,
    variant: "primary",
  },
  {
    title: "Cada negócio é único",
    description:
      "A implantação é personalizada conforme a necessidade da sua empresa, garantindo que o agente se ajuste à sua realidade e ofereça o melhor desempenho possível.",
    icon: <Cloud className="h-8 w-8" />,
    variant: "secondary",
  },
  {
    title: "Escalável e sempre disponível",
    description:
      "Atenda mais clientes, processe mais dados e expanda processos sem perder desempenho — seu agente cresce junto com o seu negócio.",
    icon: <Rocket className="h-8 w-8" />,
    variant: "primary",
  },
  {
    title: "Insights e suporte sempre à mão",
    description:
      "Além de gerar relatórios em tempo real e organizar informações, você conta com nossa equipe para suporte e manutenção sempre que necessário.",
    icon: <BarChart3 className="h-8 w-8" />,
    variant: "secondary",
  },
]