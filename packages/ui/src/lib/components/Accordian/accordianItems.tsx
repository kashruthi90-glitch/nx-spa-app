import { useState } from 'react';
import styles from './accordian.module.scss';

function AccordianItems(props: any) {
  const [show, setShow] = useState(false);

  const { item } = props;
  const Comp = item.Component;

  function toggleView(evt: any) {
    evt.stopPropagation();
    setShow(!show);
  }

  return (
    <div className={styles['accordion-items']}>
      <div className={styles['accordion-title']}>
        <div> {item.title} </div>
        <button onClick={toggleView}> {show ? '+' : '-'} </button>
      </div>
      <div>
        {show && <Comp />}
      </div>
    </div>
  );
}

export default AccordianItems;