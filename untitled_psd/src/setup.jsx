import { useState } from 'react'

import './setup.css'
import Background from './assets/Room/background/background.jsx';
//import Effects from './assets/Room/effects/effects.jsx';
//import Foreground from './assets/Room/foreground/foreground.jsx';
import Midground from './assets/Room/midground/midground.jsx';

function App() {

  return (
    <div className="scene">
      <Background  />
      <Midground />
    </div>

  );
}

export default App
