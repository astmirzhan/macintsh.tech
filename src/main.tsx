import { hydrate } from 'preact';
import { App } from './App';
import './styles.css';

// The HTML is prerendered at build time; hydrate attaches behaviour to it without re-rendering.
hydrate(<App />, document.getElementById('app')!);
