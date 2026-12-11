# ÁLIBI — onde paramos (leia isto primeiro numa conversa nova)

Atualizado em 02/12/2026. Perfil TikTok @alibi.criminal (~18,6 mil seguidores). Regras de roteiro, edição e postagem: skill `alibi-perfil` (`.claude/skills/alibi-perfil/SKILL.md`). Leia a skill antes de qualquer vídeo.

## Última entrega (02/12/2026)
**Nº 052 — Caso Eloá** (série Áudio real), 1min35, `_reels/alibi-lote4` composição `052-Eloa` (`src/v/eloa.tsx`), capa `Capa-052-Eloa`,
pacote em `POSTAGEM-052-Eloa.md`. 51 vídeos já postados antes dele. Voz montada por `monta.py` (parte 1 + áudio real RedeTV! 2008 + parte 2).
- Fontes de imagem que funcionam aqui: Wikimedia Commons (vídeos transcodificados, com User-Agent), miniaturas `i.ytimg.com`, TikTok via yt-dlp.
  YouTube: metadados sim, download não (googlevideo bloqueado). Sites de notícia: bloqueados pelo proxy.
- Download dos MP3 do ElevenLabs precisou de autorização do usuário nesta sessão.

## O que os dados mostraram (Windsor.ai, últimos 30 dias)
- Mais seguidores: Banco Central (360 mil views → 8.346 seguidores), Daniella Perez (1,1 mi → 5.516), LOUD Coringa DNA (117 mil → 2.477).
- Edits emocionais dão alcance, mas poucos seguidores (Eliza: 214 mil → 133). Live Campo Grande: 108 mil → 70.
- Vídeos > 2,5 min: < 3% assistem até o fim. Ideal 60–75 s. Post sem legenda performa mal.
- Windsor no teste grátis lê só 30 dias.

## Séries fixas (moldes prontos em `_reels/alibi-lote4/src/series.tsx`)
1. Áudio real (`AudioReal`) · 2. Versão × Fato (`VersaoFato`) · 3. Quem era ela (moldura Cinema: `src/v/elize.tsx`, `src/v/maddie.tsx`) · 4. Você resolveria? (`VoceResolveria`) · 5 (proposta): POV curto com imagem real.
Plano completo: Doc "Álibi — plano para virar marca" (https://claude.ai/artifact/9z2GnuwWKvGvN6AwPT3Xq1).

## Ferramentas instaladas neste ambiente
- Efeito 3D em foto real: `python3 _reels/tools/parallax.py foto.jpg saida.mp4 [seg] [força]` (Depth Anything V2 Small; ~20 s por foto de 4 s).
- Demucs (separar voz de música), rembg (recortar pessoa), faster-whisper (transcrição), yt-dlp (TikTok funciona; YouTube não).
- Render Remotion: `cd _reels/alibi-lote4 && npx remotion render src/index.ts <Comp> out/x.mp4 --browser-executable=/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell`
- Se faltar torch/demucs numa sessão nova: `pip install --break-system-packages --index-url https://download.pytorch.org/whl/cpu torch torchaudio && pip install --break-system-packages demucs rembg transformers`

## Peças de marca já prontas (`entregas/`)
Molduras 2 min (Dossiê/Fita/Cinema), adesivos ÁLIBI, pano de fundo do perfil (Cena do crime recomendado), edits Eliza/Elize/Madeleine.

## Jogo Arquivo Álibi (site https://alibijogos.com.br)
Repositório privado `hevely9/arquivo-alibi-fonte` (ler `ESTADO.md` lá). Falta: links de checkout da Kiwify → ligar botões; voltar salas para 24 h / 5 por compra antes de vender.
