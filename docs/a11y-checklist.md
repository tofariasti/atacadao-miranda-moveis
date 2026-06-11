# Checklist de acessibilidade — Atacadão Miranda Móveis

## Automatizado (Puppeteer)

Execute após build:

```bash
npm run capture:marketing
```

Screenshots gerados em `docs/marketing/` para viewports:

- 390×844 (mobile)
- 320×568 (mobile pequeno)
- 768×1024 (tablet)
- 1280×800 (desktop)
- 1440×900 (desktop largo)

## Manual — WCAG 2.1 AA

### Teclado

- [ ] Tab percorre header → conteúdo → formulários → footer sem armadilhas
- [ ] Skip link "Pular para o conteúdo" visível ao focar
- [ ] Menu mobile abre/fecha com Enter/Escape
- [ ] Lightbox da galeria fecha com Escape
- [ ] Ambos os formulários (televendas e visita) são alcançáveis via teclado

### Contraste

- [ ] Texto do hero sobre overlay legível
- [ ] Botões primários (vermelho) e WhatsApp com contraste ≥ 4.5:1
- [ ] Preços em cards de ofertas legíveis sobre fundo branco
- [ ] Links no footer visíveis no hover e focus

### Motion

- [ ] Com `prefers-reduced-motion: reduce` ativo, animações (parallax, pulse, marquee, partículas) desativadas

### Screen reader

- [ ] `lang="pt-BR"` no `<html>`
- [ ] Landmarks: `header`, `main`, `footer`, `nav`
- [ ] Formulários com `<label>` associados a cada campo
- [ ] Erros do formulário em `role="alert"` / `aria-live="polite"`
- [ ] Imagens da galeria com `alt` descritivo
- [ ] Botão flutuante WhatsApp com `aria-label`

### Responsivo

- [ ] 320px — sem scroll horizontal, formulários em coluna única
- [ ] 390px — menu hamburger funcional
- [ ] 768px — grid de departamentos 2 colunas
- [ ] 1024px+ — navegação desktop completa; formulários lado a lado
