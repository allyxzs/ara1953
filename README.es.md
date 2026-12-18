# ara1953 · Bakery Production Planner

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

<img src="assets/logo.svg" width="96" alt="logo">

**Trabaja hacia atrás desde la apertura: bandejas, horneadas, harina, primera masa.**

## Qué hace

Planifica la mañana de la panadería a partir de demanda, capacidad de bandeja, minutos de horno y fermentación, harina por unidad y temperatura: bandejas y horneadas por producto, harina total, carga del horno contra tu ventana y un cronograma inverso (mezclar → fermentar → hornear → listo en la apertura) para cada producto.

## Demo (determinista, sin conexión)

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

![Captura de la interfaz](assets/print.png)

Gráfico generado por la propia herramienta (`./bin/ara1953 grafico assets/grafico.svg`):

![grafico](assets/grafico.svg)

## Cómo ejecutarlo

```bash
./bin/ara1953 serve        # http://127.0.0.1:19530
./bin/ara1953 --version
make check
```

Luego abre la dirección impresa (solo 127.0.0.1). La interfaz es trilingüe: inglés por defecto, con selector PT/ES y preferencia guardada.

## API local

| Endpoint | Descripción |
|---|---|
| `GET /api/health` | `{"ok":true,"agente":"ara1953","porta":19530}` |
| `GET /api/demo` | resultado determinista de la demo |
| `POST /api/plan` | cálculo principal, cuerpo JSON como `exemplo/bakery.json` |

Todos los endpoints son JSON local; nada sale de tu máquina.

## Pruebas

```bash
make check
```

Las pruebas cubren los cálculos centrales, la validación, el determinismo del gráfico, la página trilingüe (mismas claves i18n en EN/PT/ES) y los tres README.

## Privacidad

Local-first: escucha solo en 127.0.0.1, cero dependencias, sin CDN, sin telemetría, sin red externa.

## Límites honestos

Demanda, fermentación y tiempos de horno son estimaciones: la masa sigue la temperatura y la fuerza de la harina, juzga al tacto y ajusta. Costos y precios no se modelan aquí; la harina total excluye espolvorear, pérdidas y prefermentos, salvo que los incluyas en la harina por unidad.

## Licencia

MIT © 2026 allyxzs. Parte de la familia ARA (19xx — Comida, Sabor y Orígenes).
