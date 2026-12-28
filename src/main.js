import { Shell } from './core/shell.js';
import { BreachScene } from './scenes/breach.js';

window.game = new Shell({ game: 'beanbrigade', key: 'breach', Scene: BreachScene });
