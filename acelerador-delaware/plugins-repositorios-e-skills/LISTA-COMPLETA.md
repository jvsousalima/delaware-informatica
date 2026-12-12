# Plugins, Repositórios GitHub & Skills — Inventário Completo

Esta pasta organiza todos os **repositórios GitHub**, **MCP servers**, **skills de agentes** e **plugins do Antigravity** relevantes para evoluir:
1. Nossos sites de alta conversão e UI/UX (nesta conversa)
2. Modelos 3D reais no **Blender**
3. Jogos e mapas no **Roblox Studio**
4. Vídeo e imagem **sem pagar Higgsfield**

---

## 1. Para Esta Conversa (Sites 10x, UI & Conversão)
- **`anthropics/skills` (`frontend-design`)** — https://github.com/anthropics/skills  
  Instalar: `npx skills add anthropics/skills@frontend-design`
- **`jakubkrehel/skills`** (`better-interface`, `better-colors`, `better-typography`) — https://github.com/jakubkrehel/skills  
  Instalar: `npx skills add jakubkrehel/skills`
- **`freshtechbro/claudedesignskills`** (Skill do **Magic UI** + componentes animados Tailwind/Framer Motion) — https://github.com/freshtechbro/claudedesignskills
- **`Philotheephilix/reactbits.dev-skill`** (Skill oficial do registro **React Bits**) — https://github.com/Philotheephilix/reactbits.dev-skill
- **Plugins no Antigravity Marketplace (sugeridos para instalar com 1 clique pelo card):**
  - `antigravity-plugins-partners/plugin/mobbin` (**Mobbin** — +600 mil telas reais de apps/sites e skill de redesign)
  - `antigravity-plugins-official/plugin/modern-web-guidance-plugin` (**Modern Web Guidance**)
  - `antigravity-plugins-partners/plugin/figma` (**Figma MCP** — transformar Figma em código)

---

## 2. Blender & Geração de Modelos 3D Reais
*Por que scripts Python puros geram modelos fracos:* IAs gerando vértices no código criam formas primitivas/quadradas. O fluxo profissional é gerar a malha orgânica/PBR com IA 3D dedicada e usar o **Blender MCP** para limpeza, UV, retopologia, iluminação e exportação `.glb`/`.fbx`.

- **`ahujasid/mcp-for-blender`** (antigo `blender-mcp`) — https://github.com/ahujasid/mcp-for-blender  
  Comando: `uvx mcp-for-blender`
- **`Tencent-Hunyuan/Hunyuan3D-2`** / **`Hunyuan3D-2.1`** (geração 3D open source + texturas PBR) — https://github.com/Tencent-Hunyuan/Hunyuan3D-2.1
- **`VAST-AI-Research/TripoSR`** (Image-to-3D rápido, licença MIT) — https://github.com/VAST-AI-Research/TripoSR
- **`sandraschi/blender-mcp`** (automação headless FastMCP no Blender) — https://github.com/sandraschi/blender-mcp
- **`dwgx/blender-copilot`** — https://github.com/dwgx/blender-copilot
- **`RFingAdam/meshwire`** — https://github.com/RFingAdam/meshwire

---

## 3. Roblox Studio, Luau & Arquitetura de Jogos
*Por que mapas criados só com "gera o mapa no Studio" ficam ruins:* `Instance.new("Part")` gera blocos sem silhueta e código fora do Rojo vira espaguete. Use **Rojo + arquitetura modular + MeshParts importados do Blender + Lighting (Atmosphere/ColorCorrection)**.

- **`rojo-rbx/rojo`** (sincronização VS Code / Git <-> Roblox Studio) — https://github.com/rojo-rbx/rojo
- **`Sleitnick/Knit`** (framework Service/Controller em Luau) — https://github.com/Sleitnick/Knit
- **`roblox-ts/roblox-ts`** & **`rbxts-flamework/flamework`** (TypeScript estrito + injeção de dependência para Roblox) — https://github.com/roblox-ts/roblox-ts
- **`lune-org/lune`** (runtime Luau standalone para testes e build) — https://github.com/lune-org/lune
- **`MSayib/roblox-dev-skill`** — https://github.com/MSayib/roblox-dev-skill
- **`EL4CTEO/roblox-skills`** (busca via `npx skills` / GitHub)
- **MCPs extras da comunidade Roblox:**
  - `jundayoo/roblox-studio-ultimate-mcp` — https://github.com/jundayoo/roblox-studio-ultimate-mcp
  - `hope1026/weppy-roblox-mcp` — https://github.com/hope1026/weppy-roblox-mcp
  - `iknouee/roblox-studio-mcp` — https://github.com/iknouee/roblox-studio-mcp
  - `Chrrxs/robloxstudio-mcp` — https://github.com/Chrrxs/robloxstudio-mcp

---

## 4. Alternativas Gratuitas / Open Source ao Higgsfield (Vídeo & Imagem)
- **`remotion-dev/skills`** (vídeos e Reels programáticos em React sem marca d'água) — https://github.com/remotion-dev/skills (`npx skills add remotion-dev/skills`)
- **`comfyanonymous/ComfyUI`** (pipeline local em nós sem mensalidade) — https://github.com/comfyanonymous/ComfyUI
- **`Wan-Video/Wan2.1`** (vídeo Text-to-Video & Image-to-Video open weights) — https://github.com/Wan-Video/Wan2.1
- **`black-forest-labs/flux`** (**FLUX.1**, geração de imagem fotorrealista open weights) — https://github.com/black-forest-labs/flux
- **`Lightricks/LTX-Video`** (vídeo latente rápido open source) — https://github.com/Lightricks/LTX-Video

---

## 5. Inventário do Que JÁ Está Instalado Neste Computador (Antigravity)
- **MCP `Roblox_Studio`** (31 ferramentas ativas direto no Studio)
- **Plugin `chrome-devtools-plugin`** (`C:\Users\jvara\.gemini\config\plugins\chrome-devtools-plugin` — skills `chrome-devtools`, `a11y-debugging`, `cookie-debugging`, `debug-optimize-lcp`, `memory-leak-debugging`, `troubleshooting`)
- **Skill `roblox-master-builder`** (`C:\Users\jvara\.gemini\config\skills\roblox-master-builder\SKILL.md`)
- **Skills Built-in Antigravity** (`generative_ui`, `agy-customizations`, `antigravity-guide`, `automation`, `migrate-agent-settings`, `migrate-workflows`, `plugin`, `swarm`, `ui-plugin-navigation`)
