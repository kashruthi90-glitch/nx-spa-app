import styles from './accordian.module.scss';
import AccordianItems from './accordianItems';
import { JSX } from 'react';

type Props = {
  config: Array<{
    title: string,
    Component: () => JSX.Element;
  }>
}

export function Accordian(props: Props) {
  const { config } = props;
  return (
    <div className={styles['accordion-main-container']}>
      {config.map((ele) => {
        return <AccordianItems item={ele} />
      })
      }
    </div>
  );
}

export default Accordian;



