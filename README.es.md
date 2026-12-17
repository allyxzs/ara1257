<p align="center"><img src="assets/demo.gif" alt="ARA 1257 demo" width="720"></p>

<p align="center"><img src="assets/logo.svg" alt="ARA 1257 logo" width="120"></p>

# ARA 1257 — Panel de Flujo de Caja

**Números y metas en olas — el saldo de un vistazo, sin conexión.**

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![CI](https://github.com/allyxzs/ara1257/actions/workflows/ci.yml/badge.svg)

## Qué hace

ARA 1257 visualiza números y metas de flujo de caja (familia ARA 12xx — Trabajo, Negocios y Producción). Diseño: azul real / panel de saldo con olas.

- Interfaz trilingüe EN (predeterminado) / PT / ES con selector y preferencia guardada
- CLI + API JSON local, demo determinista sin conexión, gráfico SVG del propio código
- Solo biblioteca estándar, cero dependencias

## Interfaz

![ARA 1257](assets/print.png)

## Gráfico generado por el propio código

![chart](assets/grafico.svg)

## Cómo ejecutarlo

TypeScript, standard library only.

```bash
./bin/ara1257 demo
./bin/ara1257 panel exemplo/meses.json
./bin/ara1257 grafico assets/grafico.svg
./bin/ara1257 serve   # http://127.0.0.1:12570
make check
```

## Demo determinista

```text
ARA 1257 - Cash Flow Panel (demo, 2026-12-17)
inflows 280800 · outflows 239000 · net 41800 · goal 107.2%
best 2026-12 · worst 2026-09
- 2026-07 net 5500 cumulative 5500
- 2026-08 net 6600 cumulative 12100
- 2026-09 net 2600 cumulative 14700
- 2026-10 net 9100 cumulative 23800
- 2026-11 net 8400 cumulative 32200
- 2026-12 net 9600 cumulative 41800
```

## Ejemplo de entrada

Consulta [`exemplo/`](exemplo/) — datos ficticios fijos (fecha de referencia 2026-12-17), totalmente sin conexión.

## API local

| Method | Route | Description |
|---|---|---|
| GET | `/api/health` | `{"ok":true,"agente":"ara1257","porta":12570}` |
| GET | `/api/demo` | deterministic demo summary |
| POST | `/api/panel` | ejecuta el análisis principal sobre el JSON de entrada |

## Pruebas

```bash
make test
make check   # tests + chart byte-for-byte diff + demo + example
```

## Privacidad

Funciona solo en `127.0.0.1`, sin conexión, sin telemetría, sin CDN y sin nube. Tus datos nunca salen de tu máquina.

## Límites honestos

Es un organizador local de los números que proporcionas. **No** sustituye a un contador, asesor financiero ni registros oficiales, y sus indicadores son ilustrativos, no asesoramiento financiero. Confirma las decisiones con un profesional cualificado.

## Licencia

MIT © 2026 allyxzs. See [LICENSE](LICENSE).
