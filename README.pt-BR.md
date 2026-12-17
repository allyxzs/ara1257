<p align="center"><img src="assets/demo.gif" alt="ARA 1257 demo" width="720"></p>

<p align="center"><img src="assets/logo.svg" alt="ARA 1257 logo" width="120"></p>

# ARA 1257 — Painel de Fluxo de Caixa

**Números e metas em ondas — o saldo num olhar, offline.**

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![CI](https://github.com/allyxzs/ara1257/actions/workflows/ci.yml/badge.svg)

## O que faz

O ARA 1257 visualiza números e metas de fluxo de caixa (família ARA 12xx — Trabalho, Negócios & Produção). Layout: azul royal / painel de saldo com ondas.

- Interface trilíngue EN (padrão) / PT / ES com seletor e preferência salva
- CLI + API JSON local, demo determinística offline, gráfico SVG do próprio código
- Só biblioteca padrão, zero dependências

## Interface

![ARA 1257](assets/print.png)

## Gráfico gerado pelo próprio código

![chart](assets/grafico.svg)

## Como rodar

TypeScript, standard library only.

```bash
./bin/ara1257 demo
./bin/ara1257 panel exemplo/meses.json
./bin/ara1257 grafico assets/grafico.svg
./bin/ara1257 serve   # http://127.0.0.1:12570
make check
```

## Demo determinística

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

## Exemplo de entrada

Veja [`exemplo/`](exemplo/) — dados fictícios fixos (data de referência 2026-12-17), totalmente offline.

## API local

| Method | Route | Description |
|---|---|---|
| GET | `/api/health` | `{"ok":true,"agente":"ara1257","porta":12570}` |
| GET | `/api/demo` | deterministic demo summary |
| POST | `/api/panel` | executa a análise principal sobre o JSON de entrada |

## Testes

```bash
make test
make check   # tests + chart byte-for-byte diff + demo + example
```

## Privacidade

Roda só em `127.0.0.1`, offline, sem telemetria, sem CDN e sem nuvem. Seus dados nunca saem da sua máquina.

## Limites honestos

É um organizador local dos números que você fornece. **Não** substitui contador, consultor financeiro nem registros oficiais, e seus indicadores são ilustrativos, não recomendação financeira. Confirme decisões com um profissional qualificado.

## Licença

MIT © 2026 allyxzs. See [LICENSE](LICENSE).
