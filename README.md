# 🚀 MeuNegocioAI — RanchoFácil (Cotação e Entrega de Rancho com IA)

> Projeto prático desenvolvido para o desafio da **DIO (Digital Innovation One)** com foco em validação de negócio usando IA como co-founder e construção de um **MVP funcional no Lovable**.

---

## 📌 Sobre o Projeto

Este repositório documenta a jornada completa de concepção, validação de mercado e prototipação do **RanchoFácil**, um serviço de cotação e entrega de compras grandes de supermercado/atacarejo ("rancho") para a região de **Foz do Iguaçu (PR)**.

### 🗺️ Status das Etapas

- [x] **Etapa 1 — Levantamento e Análise das Dores:** Ideação de 3 propostas de negócio e análise comparativa para viabilidade de MVP.
- [x] **Etapa 2 — Validação de Mercado:** Escolha da dor final, estimativa de mercado (`TAM`, `SAM` e `SOM`), *Business Model Canvas*, tese do MVP e escopo manual.
- [x] **Etapa 3 — Mega Prompt Estruturado:** Especificação completa em Markdown pronta para o Lovable (fluxo do cliente, painel admin e Lovable Cloud).
- [ ] **Etapa 4 — Construção, Testes e Segurança no Lovable:** Execução no modo *Plan*, testes como cliente real, prompt consolidado de correções e revisão de segurança.
- [ ] **Etapa 5 — Publicação e Portfólio:** Deploy público do MVP, código sincronizado no repositório e evidências visuais (prints das telas e do painel).

---

## 🎯 Dor Escolhida e Proposta de Valor

Fazer compras grandes do mês ("rancho") em mercados e atacadões exige tempo, transporte e esforço físico. Aplicativos tradicionais de delivery atendem bem compras pequenas e rápidas, mas não resolvem o **rancho mensal** com foco em **comparação de preço e comodidade**.

O **RanchoFácil** atende inicialmente **Foz do Iguaçu (PR)**, com foco em:
- Casais com filhos;
- Pessoas sem tempo para enfrentar filas;
- Moradores distantes de grandes mercados/atacarejos;
- Pessoas sem carro ou com dificuldade de locomoção.

---

## 📊 Tamanho de Mercado (`TAM`, `SAM` e `SOM`)

Baseado nos dados do **Censo Demográfico 2022 (IBGE)**, considerando rancho médio de **R\$ 800/mês** e receita estimada de **R\$ 40/rancho** (5%):

| Nível | Base de Cálculo | Domicílios | GMV Estimado/ano | Receita Estimada/ano |
| :--- | :--- | :--- | :--- | :--- |
| **TAM** *(Brasil)* | Domicílios particulares ocupados no país | 72,4 milhões | R\$ 695 bilhões | R\$ 34,7 bilhões |
| **SAM** *(Foz do Iguaçu)* | ~101 mil domicílios × 30% com perfil digital | ~30.300 | R\$ 291 milhões | R\$ 14,5 milhões |
| **SOM** *(Meta Ano 1)* | 0,5% do SAM | **150 famílias/mês** | R\$ 1,44 milhão | **R\$ 72 mil/ano** |

---

## 🧪 Tese do MVP e Escopo Manual

- **Tese:** Famílias e moradores de Foz do Iguaçu aceitam montar sua lista de rancho em um formulário simples e fechar a compra via WhatsApp em troca de economia e entrega em casa — com disposição para migrar para um **Plano Pro** quando o volume mensal supera o limite gratuito (**Plano Grátis:** até R\$ 300/pedido e máx. 3 pedidos/mês).
- **O que ficou manual de propósito:** A cotação nos atacadões locais, o envio do orçamento, o link de pagamento/Pix e o agendamento da entrega acontecem manualmente via **WhatsApp** para validar a demanda antes de integrar ERPs de mercados ou gateways de pagamento.

📄 **Documentação detalhada da Etapa 2 (Canvas, hipóteses e escopo):**  
👉 [`docs/02-validacao-e-canvas.md`](./docs/02-validacao-e-canvas.md)

⚡ **Mega Prompt pronto para colar no Lovable:**  
👉 [`docs/03-mega-prompt-lovable.md`](./docs/03-mega-prompt-lovable.md)

---

## 📁 Estrutura Atual do Repositório

```text
MeuNegocioAI/
├── README.md                              # Documentação principal do projeto
├── MeuNegócioAI.txt                       # Enunciado e diretrizes do desafio da DIO
└── docs/
    ├── 01-ideacao-e-analise-de-dores.md   # Detalhamento das 3 ideias e análise de co-founder
    ├── 02-validacao-e-canvas.md           # TAM/SAM/SOM, Business Model Canvas, Tese e Escopo Manual
    └── 03-mega-prompt-lovable.md          # Mega Prompt em Markdown para gerar o MVP no Lovable
```

---

## 📝 Próximas Seções a Serem Preenchidas

Após a construção e publicação no Lovable:
- **Correções aplicadas** após os testes como cliente;
- **Endereço da aplicação publicada**;
- **Prints das telas e do painel administrativo**.
