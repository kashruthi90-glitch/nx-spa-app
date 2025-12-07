// Uncomment this line to use CSS modules
// import styles from './app.module.scss';
import { Accordian } from '@nx-spa-app/ui';
import { config } from './utils/config';

export function App() {
  return (
    <div>
      <Accordian config={config} />
    </div>
  );
}

export default App;


