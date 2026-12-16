# Protenmix Engenharia — Institucional B2B (100% Estático)

Landing page B2B de alta conversão desenvolvida para a **Protenmix Engenharia Ltda**, especializada exclusivamente na **execução de protensão não aderente com cordoalhas engraxadas** em Pernambuco, Paraíba, Alagoas e Rio Grande do Norte.

## Arquitetura & Diferenciais Técnicos
- **100% Estático (`output: 'export'`):** Sem servidores, sem banco de dados e custo zero de hospedagem (compatível com **Cloudflare Pages** e **GitHub Pages**).
- **Conversão Direta em 1 Clique:** CTAs inteligentes e calculadora/formulário estático que formata automaticamente o resumo técnico da obra para o WhatsApp Comercial (`wa.me`), com fallback imediato para e-mail corporativo (`mailto:`).
- **SEO Técnico B2B Regional:** Metadados completos, Open Graph (`pt_BR`), `robots.txt`, `sitemap.xml` e dados estruturados `JSON-LD` (`HomeAndConstructionBusiness` / `LocalBusiness` + `OfferCatalog`).

---

## Atualização Rápida de Dados Corporativos (10 segundos)
Todos os dados cadastrais, telefone comercial, CNPJ e registro CREA estão centralizados em um único arquivo tipado:

- `src/config/company.ts`

Campos prontos para atualização antes do lançamento:
- `whatsappNumber`: Número oficial do WhatsApp Comercial com DDI + DDD (apenas dígitos, ex.: `"5581993999340"`).
- `whatsappDisplay`: Número formatado para exibição (ex.: `"(81) 99399-9340"`).
- `cnpj`: Conferir o CNPJ oficial antes da publicação.
- `creaRegistration`: Preencher caso deseje exibir o número do CREA no rodapé (se mantido vazio `""`, o rodapé exibe automaticamente *"Conformidade técnica CREA, ABNT e NRs"*).

---

## Imagens Locais (`public/images/`)
O layout consome os ativos oficiais da Protenmix em `public/images/`:
- `/images/logo-protenmix.png` (Logo oficial ProtenMix® Engenharia em PNG transparente)
- `/images/hero-protensao.jpg` (Foto panorâmica de laje protendida com cordoalhas engraxadas azuis)
- `/images/tecnica-protensao.jpg` (Close técnico de macaco hidráulico tensionando cordoalha engraxada)
- `/images/obra-galeria-1.jpg` e `/images/obra-galeria-2.jpg` (Fotos reais em canteiro da obra **Galeria de Arte Maraçani França — Piedade, Jaboatão dos Guararapes - PE**)
- `/images/casas-com-protensao.jpg` (Obra residencial com laje nervurada protendida)
- `/images/piso-industrial-protendido.jpg` (Piso industrial protendido)
- `/images/comparativo-viga-protensao.jpg` (Comparativo técnico de comportamento estrutural)

---

## Comandos de Desenvolvimento & Build

```bash
# Instalar dependências
npm install

# Rodar ambiente de desenvolvimento (http://localhost:3000)
npm run dev

# Verificar tipagem TypeScript
npm run typecheck

# Gerar exportação estática de produção na pasta out/
npm run build
```

## Deploy Gratuito no Cloudflare Pages
1. Conecte o repositório Git no painel do **Cloudflare Pages**.
2. Configure:
   - **Build command:** `npm run build`
   - **Build output directory:** `out`
3. Vincule o domínio customizado `protenmix.com.br` / `www.protenmix.com.br`.
