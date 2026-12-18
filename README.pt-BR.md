# ara1953 · Bakery Production Planner

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

<img src="assets/logo.svg" width="96" alt="logo">

**Trabalhe de trás para frente da abertura: assadeiras, fornadas, farinha, primeira massa.**

## O que faz

Planeja a manhã da padaria a partir de demanda, capacidade da assadeira, minutos de forno e fermentação, farinha por unidade e temperatura: assadeiras e fornadas por produto, farinha total, carga do forno contra sua janela e um cronograma reverso (misturar → fermentar → assar → pronto na abertura) para cada produto.

## Demo (determinística, offline)

```bash
./bin/ara1953 demo
./bin/ara1953 plan exemplo/bakery.json
```

```json
{
  "open_time": "07:00",
  "oven_trays": 8,
  "window_min": 240,
  "products": [
    {
      "name": "Pão francês",
      "demand": 240,
      "trays": 10,
      "batches": 2,
      "flour_kg": 7.68,
      "oven_c": 220,
      "bake_min": 18,
      "proof_min": 60,
      "mix_at": "05:22",
      "proof_at": "05:42",
      "bake_at": "06:42",
      "ready_at": "07:00"
    },
    {
      "name": "Croissant",
      "demand": 60,
      "trays": 5,
      "batches": 1,
      "flour_kg": 2.28,
      "oven_c": 190,
      "bake_min": 16,
      "proof_min": 120,
      "mix_at": "04:24",
      "proof_at": "04:44",
      "bake_at": "06:44",
      "ready_at": "07:00"
    },
    {
      "name": "Bolo de cenoura",
      "demand": 12,
      "trays": 3,
      "batches": 1,
      "flour_kg": 2.64,
      "oven_c": 180,
      "bake_min": 40,
      "proof_min": 0,
      "mix_at": "06:00",
      "proof_at": "06:20",
      "bake_at": "06:20",
      "ready_at": "07:00"
    },
    {
      "name": "Pão de queijo",
      "demand": 180,
      "trays": 6,
      "batches": 1,
      "flour_kg": 3.24,
      "oven_c": 200,
      "bake_min": 22,
      "proof_min": 0,
      "mix_at": "06:18",
      "proof_at": "06:38",
      "bake_at": "06:38",
      "ready_at": "07:00"
    }
  ],
  "total_units": 492,
  "total_trays": 24,
  "total_flour_kg": 15.84,
  "oven_minutes": 114,
  "oven_load_pct": 47.5,
  "first_mix_at": "04:24",
  "warnings": [
    "dough_by_feel"
  ]
}
```

![Print da interface](assets/print.png)

Gráfico gerado pela própria ferramenta (`./bin/ara1953 grafico assets/grafico.svg`):

![grafico](assets/grafico.svg)

## Como rodar

```bash
./bin/ara1953 serve        # http://127.0.0.1:19530
./bin/ara1953 --version
make check
```

Depois abra o endereço impresso (só 127.0.0.1). A interface é trilíngue: inglês por padrão, com seletor PT/ES e preferência salva.

## API local

| Endpoint | Descrição |
|---|---|
| `GET /api/health` | `{"ok":true,"agente":"ara1953","porta":19530}` |
| `GET /api/demo` | resultado determinístico da demo |
| `POST /api/plan` | cálculo principal, corpo JSON como `exemplo/bakery.json` |

Todos os endpoints são JSON local; nada sai da sua máquina.

## Testes

```bash
make check
```

Os testes cobrem os cálculos centrais, validação, determinismo do gráfico, a página trilíngue (mesmas chaves i18n em EN/PT/ES) e os três READMEs.

## Privacidade

Local-first: escuta só em 127.0.0.1, zero dependências, sem CDN, sem telemetria, sem rede externa.

## Limites honestos

Demanda, fermentação e tempos de forno são estimativas — a massa segue temperatura e força da farinha, julgue pelo toque e ajuste. Custos e preços não são modelados aqui; a farinha total exclui polvilhar, perdas e pré-fermentos, salvo se você incluí-los na farinha por unidade.

## Licença

MIT © 2026 allyxzs. Parte da família ARA (19xx — Comida, Sabor & Origens).
