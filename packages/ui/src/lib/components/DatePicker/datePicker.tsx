import styles from './datePicker.module.scss';
import { useState, useRef, useLayoutEffect } from 'react';
import DatePickerModel from './datePickerModel';

export default function DateTimePicker() {
    const [toggleDatePicker, setToggelDatePicker] = useState(false);
    const [selectedDate, setSelectedDate] = useState<string>('');

    const ref = useRef<HTMLInputElement>(null);
    const modelRef = useRef<HTMLDivElement>(null);

    useLayoutEffect(() => {
        if (ref?.current) {
            const rect = ref.current.getBoundingClientRect();
            const positionX = rect.x;
            if (modelRef && 'current' in modelRef && modelRef.current) {
                modelRef.current.style.left = `${positionX}px`;
            }
        }
    }, [toggleDatePicker]);

    function handleToggleDatePicker() {
        setToggelDatePicker(!toggleDatePicker);
    }

    return (
        <div>
            <label htmlFor="date-picker"> Pick date </label>
            <input id="date-picker" name="datePicker" onClick={handleToggleDatePicker} ref={ref} value={selectedDate}/>
            <div id="date-model-container" className={styles['date-model-container']}></div>
            <DatePickerModel
                isOpen={toggleDatePicker}
                ref={modelRef}
                setSelectedDate={setSelectedDate}
                handleToggleDatePicker={handleToggleDatePicker}
            />
        </div>
        
    );
}