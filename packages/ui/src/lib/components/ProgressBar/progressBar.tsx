import styles from './progressBar.module.scss';
import { useRef, useEffect } from 'react';

type Props = {
    stepToIncrement: number;
    totalInterval: number;
}

export function ProgressBar(props: Props) {
    const { stepToIncrement, totalInterval } = props;
    const ref = useRef<HTMLDivElement | null>(null);

    useEffect(() => {
        if (ref && ref.current) {
            if (stepToIncrement) {
                (ref.current as any).style.width = `${stepToIncrement}%`;
            } else if (totalInterval) {
                const inTheInterval = 20;
                const steps = 100/(totalInterval/inTheInterval);
                let width = 0;

                const interval = setInterval(() => {
                    if (width >= 100) {
                        width = 100;
                        clearInterval(interval);
                    } else {
                        width += steps;
                    }
                    (ref.current as any).style.width = `${width}%`;
                }, inTheInterval);
            }
        }
    }, [stepToIncrement]);

    return (
        <div className={styles['progress-container']}>
            <div className={styles['progress-bar']} ref={ref}></div>
        </div>
    );
}

export default ProgressBar;