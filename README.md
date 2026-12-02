# Cardápio Digital — Brava Burger & Grill (modelo)

Cardápio digital mobile-first com sacola, checkout sem login e envio do pedido formatado para o WhatsApp da loja.
Feito em **Next.js 15 (App Router) + TypeScript + Tailwind CSS v4 + lucide-react**. Não usa banco de dados nem backend: o site é estático e pode ser publicado de graça na Vercel.

## Rodando localmente

Requer Node.js 18.18 ou superior.

```bash
npm install
npm run dev        # http://localhost:3000
```

Outros scripts:

```bash
npm run build      # build de produção
npm run start      # servir o build
npm run typecheck  # checagem de tipos
```

## Adaptando para um novo cliente (≈10 minutos)

Tudo o que muda de uma loja para outra fica em **`src/data/storeConfig.ts`**:

| Campo | O que é |
|---|---|
| `name`, `slogan`, `description` | Identidade da loja (também usados no título e na prévia do link no WhatsApp/Instagram) |
| `whatsapp` | Número que recebe os pedidos: **apenas dígitos, com 55 + DDD**, ex: `5511987654321` |
| `phoneDisplay`, `instagram`, `address`, `mapsUrl` | Contato e localização exibidos em "Endereço e horários" |
| `images.banner`, `images.logo` | URL da foto de capa e do logo (deixe `logo` vazio para usar o ícone padrão) |
| `theme.primary`, `theme.primaryForeground` | Cor de destaque da marca e a cor do texto sobre ela |
| `delivery` | Tempo estimado, pedido mínimo e bairros com suas taxas |
| `openingHours`, `timezone` | Horários por dia da semana (horários que viram a madrugada, como 18:00–01:00, funcionam) |
| `forceOpen` | `true` = sempre mostra "Aberto agora" (bom para demonstração). Use `false` em produção para calcular pelo horário |
| `pix` | Chave Pix, tipo e titular |
| `paymentMethods` | Quais formas aparecem: `"pix"`, `"card"`, `"cash"` |
| `categories` | Abas do cardápio, na ordem de exibição |
| `addonGroups` | Grupos de adicionais/opções reutilizáveis (escolha única ou múltipla, obrigatório, limite máximo) |
| `products` | Itens. `featured: true` coloca o item em "Destaques"; `available: false` mostra "Esgotado" |

**Fotos:** use URLs do próprio cliente ou coloque os arquivos em `public/` (ex: `public/produtos/x-bacon.jpg` → `image: "/produtos/x-bacon.jpg"`). Se uma imagem não carregar, aparece um placeholder estilizado.

**Adicionais:** crie o grupo uma vez em `addonGroups` e referencie em quantos produtos quiser via `addonGroupIds: ["doneness", "burgerExtras"]`.

## Deploy na Vercel

1. Suba o projeto para um repositório no GitHub.
2. Em [vercel.com/new](https://vercel.com/new), importe o repositório. O framework Next.js é detectado sozinho e não precisa de variáveis de ambiente.
3. Clique em **Deploy**. Para cada novo cliente: clone o repositório, edite o `storeConfig.ts` e crie um novo projeto na Vercel (dá para apontar um domínio próprio depois).

Pela CLI: `npx vercel` (prévia) e `npx vercel --prod`.

## Estrutura

```
src/
├── app/                 layout (fontes, tema, metadados), página e estilos globais
├── components/
│   ├── Menu.tsx         página principal: busca, abas fixas com scroll-spy e seções
│   ├── StoreHeader.tsx  banner, logo, status de funcionamento e informações rápidas
│   ├── InfoSheet.tsx    endereço, horários, taxas, pagamentos e contato
│   ├── CategoryNav.tsx  barra fixa com busca e abas de categoria
│   ├── ProductCard.tsx  card de lista e card grande dos Destaques
│   ├── ProductSheet.tsx personalização: adicionais, observação, quantidade e total
│   ├── CartBar.tsx      barra flutuante da sacola
│   ├── CartSheet.tsx    sacola → checkout → confirmação
│   └── Sheet.tsx        base de modal/drawer (bottom sheet no celular)
├── context/CartContext.tsx   estado da sacola (salvo no localStorage)
├── data/storeConfig.ts       ← DADOS DA LOJA
├── lib/                      formatação BRL, status aberto/fechado, montagem da mensagem
└── types/                    tipos TypeScript
```

## Comportamentos

- A sacola e os dados do cliente (nome e endereço) ficam salvos no navegador, então quem volta encontra tudo preenchido.
- Itens com o mesmo produto, opções e observação são somados na sacola em vez de duplicados.
- O checkout bloqueia o envio abaixo do pedido mínimo, sem as opções obrigatórias, sem bairro ou endereço na entrega, e com troco menor que o total.
- O número do pedido é aleatório, com 4 dígitos, gerado no envio.
