# Circuit fault finder

Finds a broken resistor with as few voltage measurements as possible.

![Tool](report/figures/tool.png)

## Features

- Node voltages for every possible fault
- Suggests the measurement that tells the most
- Works with 5% part tolerance

## Results

| Circuit | Random order | Best point |
|---|---|---|
| Ladder | 2.14 measurements | 1.58 |
| Resistor grid | 3.15 measurements | 1.98 |

Method and limits: [report](report/report.pdf).

## Run it

Needs Node.js 22 or newer. There are no packages to install.

```
npm start              # http://127.0.0.1:4403
npm test
npm run experiments
```

Only resistor circuits with one fault are supported. Measurements were simulated.

Developed with AI assistance (Claude).
