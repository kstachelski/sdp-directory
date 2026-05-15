# SDP Directory — Deploy no Netlify
## Tudo em 5 minutos, só Netlify, sem banco externo

---

## Passo 1 — Fazer upload no Netlify

1. Acesse https://netlify.com e crie uma conta gratuita
2. No dashboard, clique em **"Add new site" → "Deploy manually"**
3. Arraste esta pasta (ou o ZIP) para a área de upload
4. Aguarde o deploy terminar (1 minuto)

---

## Passo 2 — Configurar variáveis de ambiente

No Netlify, vá em:
**Site configuration → Environment variables → Add variable**

Adicione exatamente estas 4 variáveis:

| Key | Value |
|-----|-------|
| `ADMIN_USERNAME` | `kstachelski` |
| `ADMIN_PASSWORD_HASH` | `$2a$12$agWjZLmyqjE0o1z8RkPwOuJUpZ4qTsSn9pvyhQaFzFfbXc1bPTXIC` |
| `JWT_SECRET` | `sdp-directory-ketelins-2024-secure` |

---

## Passo 3 — Fazer redeploy

Após adicionar as variáveis:
**Deploys → Trigger deploy → Deploy site**

---

## Pronto! ✅

- Site público: `https://seu-site.netlify.app`
- Admin: clique em "Admin" no site → login com `kstachelski` / `NET.run.0141`
- Dados ficam salvos no **Netlify Blobs** (gratuito, incluído no plano)

---

## Trocar a senha no futuro

O hash acima corresponde à senha `NET.run.0141`.
Para trocar, gere um novo hash em: https://bcrypt-generator.com
(Use rounds = 12, coloque a nova senha, copie o hash gerado)
Depois atualize a variável `ADMIN_PASSWORD_HASH` no Netlify e faça redeploy.
