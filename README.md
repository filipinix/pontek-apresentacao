# Dashboard de Consumo de Tokens & Cotas (Antigravity CLI)

Este é um painel web interativo desenvolvido em React + TypeScript + Vite para monitorar em tempo real o consumo de tokens, cotas diárias de custo e cronômetros de reset do Antigravity CLI e da API Gemini.

## 🚀 Como acessar o Dashboard

O painel está configurado e rodando localmente no seguinte endereço:
👉 **[http://localhost:5173/](http://localhost:5173/)**

---

## 🛠️ Detalhes da Configuração de Inicialização Automática (Systemd)

O dashboard está integrado ao seu sistema operacional Linux através de um serviço do **systemd no escopo do usuário**. Isso garante que o dashboard inicie automaticamente assim que você efetuar login no sistema.

* **Arquivo de configuração do serviço:** `~/.config/systemd/user/token-dashboard.service`
* **Diretório de trabalho:** `/home/leandrof/token-dashboard`
* **Comando executado:** `/usr/bin/npm run dev`

### Comandos de Gerenciamento do Serviço:

* **Ver o status atual do serviço:**
  ```bash
  systemctl --user status token-dashboard.service
  ```
* **Ver os logs do console em tempo real:**
  ```bash
  journalctl --user -u token-dashboard.service -f
  ```
* **Reiniciar o servidor do dashboard:**
  ```bash
  systemctl --user restart token-dashboard.service
  ```
* **Parar o serviço temporariamente:**
  ```bash
  systemctl --user stop token-dashboard.service
  ```
* **Desativar a inicialização automática no boot:**
  ```bash
  systemctl --user disable token-dashboard.service
  ```
* **Reativar a inicialização automática no boot:**
  ```bash
  systemctl --user enable token-dashboard.service
  ```

---

## 📊 Funcionalidades do Dashboard

1. **Gauges de Consumo de Cota:**
   * **Tokens do Contexto:** Acompanha os tokens acumulados na sessão ativa do CLI (limite de 1.000.000 tokens).
   * **Cota de Custo Diária ($):** Acompanha os dólares consumidos em relação ao limite diário estabelecido ($10.00).
   * **Contador de Requisições:** Acompanha o total de chamadas enviadas à API (limite de 1.000 requisições).
2. **Resets de Cota em Tempo Real:**
   * Mostra cronômetros com contagem regressiva viva para o **Reset Horário** (taxa por minuto) e **Reset Diário** (limite de cota total às 00:00 UTC).
3. **Simulador de Playground:**
   * Permite que você digite e simule o tamanho do seu prompt e resposta esperada para prever o custo estimado em tempo real antes de enviar de fato no CLI.
   * Suporta alteração rápida entre os modelos ativos: Gemini 2.5 Flash, Gemini 1.5 Flash, Gemini 2.0 Pro e Gemini 1.5 Pro.
4. **Gráfico SVG Interativo:**
   * Exibe o histórico de consumo diário da semana com tooltips interativos de informações de Input/Output.

---

## 💡 Dicas importantes para Economizar Contexto / Tokens no CLI

* **Comando `/clear` ou `/new`:** Sempre limpe o histórico antes de começar uma tarefa grande e não relacionada. Isso impede que o CLI reenvie todas as mensagens antigas em cada chamada.
* **Comando `/rewind` ou `/undo`:** Se o modelo cometer erros nas respostas anteriores, use o rewind para voltar a um estado anterior correto, economizando tokens ao descartar trechos de código errados do contexto histórico.
* **Ignorar arquivos desnecessários:** Garanta que pastas gigantes (como `node_modules/`, `build/` ou arquivos binários de mídia) estejam devidamente ignorados no `.gitignore` do seu repositório.
