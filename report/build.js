// Builds report/report.pdf. All results come from report/results.json (npm run experiments).
import { readFileSync } from 'node:fs';
import { build, chain, eq, fig, flow, frac, i, n, o, plot, sub, sup, table } from './kit.js';
const R = JSON.parse(readFileSync('report/results.json', 'utf8')), pc = (v, d = 0) => `${(v * 100).toFixed(d)}%`, tool = (t) => fig('<img src="figures/tool.png" alt="">', t, true);
const Q = R.rows, G = Q.at(-1), f = (v) => v.toFixed(2);
await build({ title: 'Finding Faults in Resistor Circuits with Few Measurements', subtitle: 'Choosing the next test point by information gain',
  abstract: `This project finds a broken part in a circuit from a few voltage measurements. It computes the voltages for every possible fault and always suggests the measurement that separates the remaining suspects best. In a grid of ${G.parts} resistors with ${G.faults - 1} possible faults, ${f(G.smart)} measurements were enough on average, compared with ${f(G.fixed)} in random order. All measurements were simulated with 5% part tolerance.`,
  terms: 'Circuit analysis, fault diagnosis, information gain, nodal analysis.', body: `
<h2>I. Introduction</h2><p>A technician can measure many points on a board, but only a few of them help. This project has three aims:</p>
<ul><li>compute how each fault changes the voltages;</li><li>choose the most useful next measurement;</li><li>name the broken part in spite of part tolerances.</li></ul>
<h2>II. System</h2>${fig(chain([['Circuit', 'resistors, supply'], ['Fault list', 'each part open or short'], ['Node voltages', 'for every fault'], ['Best point', 'most information'], ['Answer', 'broken part']]), 'From circuit to diagnosis.', true)}
<h2>III. Method</h2><h3>A. Voltages</h3><p>Kirchhoff's current law gives one equation for each node [1]:</p>${eq(`${i('G')}${i('v')}${o('=')}${i('i')}`)}<p>The matrix <i>G</i> holds the conductances. An open part gets a very high resistance, and a shorted part a very low one.</p>
<h3>B. Next measurement</h3><p>Each suspect has a probability. After a measurement, Bayes' rule updates it. The next point is the one that is expected to reduce the uncertainty most, an idea from model-based diagnosis [2].</p>${fig(flow([['Suggest the best point'], ['Measure the voltage'], ['Update all suspects', "Bayes' rule"], ['One suspect above 95%?', 'then stop']], [3, 0, 'no']), 'Diagnosis loop.')}
<h2>IV. Results</h2>${table('Mean Number of Measurements (400 Runs Each)', ['Circuit', 'Faults', 'Random order', 'Best point', 'Correct'], Q.map((r) => [r.name, r.faults - 1, f(r.fixed), f(r.smart), `${(r.right * 100).toFixed(1)}%`]))}
<ul><li>In the grid, the method saved ${((1 - G.smart / G.fixed) * 100).toFixed(0)}% of the measurements.</li><li>In the small bridge there was no gain, because it has only two test points.</li><li>Some faults give exactly the same voltages. They are reported together.</li></ul>
<h2>V. Interactive Tool</h2>${tool('Tool with a hidden fault, redrawn in black and white. Grey parts are still suspected.')}
<h2>VI. Limitations</h2><ul><li>Only resistor circuits with a DC supply are supported.</li><li>One fault at a time is assumed.</li><li>No real board was measured.</li></ul>
<h2>VII. Conclusion</h2><p>Choosing test points by information gain helps most in larger circuits. The next step is to test it on a real board with a multimeter and to add diodes and transistors.</p>`,
  refs: ['C.-W. Ho, A. E. Ruehli, and P. A. Brennan, "The modified nodal approach to network analysis," <i>IEEE Trans. Circuits Syst.</i>, vol. CAS-22, no. 6, pp. 504–509, Jun. 1975.', 'J. de Kleer and B. C. Williams, "Diagnosing multiple faults," <i>Artif. Intell.</i>, vol. 32, no. 1, pp. 97–130, Apr. 1987.'] });
