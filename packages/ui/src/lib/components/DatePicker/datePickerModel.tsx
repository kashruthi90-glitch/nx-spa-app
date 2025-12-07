import { createPortal } from 'react-dom';
import { getMonthDateMap, DAYS, getStartOfGivenMonth } from './utils';
import { useState, forwardRef} from 'react';
import styles from './datePicker.module.scss';

export const DatePickerModel = forwardRef((props: {
    isOpen: boolean, 
    setSelectedDate: (dateVal: string) => void,
    handleToggleDatePicker: () => void
},
    ref: React.Ref<HTMLDivElement>) => {

    const [month, setMonth] = useState<number>(new Date().getMonth());

    function getPortalContent() {
        if (!month) return;

        const monthDateMap = getMonthDateMap();
        const days = Object.values(monthDateMap);
        const numbOfDays = days[month];
        const startsFrom = getStartOfGivenMonth(month);
        const monthsNames = Object.keys(monthDateMap);

        function onPrev() {
            setMonth(month-1);
        }

        function onNext() {
            setMonth(month+1);
        }

        function onDateClick(dateVal: number) {
            const currentYear = new Date().getFullYear();
            props.setSelectedDate(`${currentYear}/${month + 1}/${dateVal}`);
            props.handleToggleDatePicker();
        }

        return (
            <div className={styles['date-model-content']} ref={ref}>
                <div className={styles['date-model-header']}> 
                    <button onClick={onPrev} disabled={month === 0}> Prev </button>
                    {monthsNames[month]}
                    <button onClick={onNext} disabled={month+1 === monthsNames.length}> Next </button>
                </div>
                <div className={styles['date-model-days']}>
                    {DAYS.map((ele) => (<div> {ele} </div>))}
                    {Array(startsFrom + numbOfDays).fill(null).map((_, i) => {
                        if (i < startsFrom) {
                            return <div></div>;
                        }
                        return (
                            <button className={styles['date-model-date']} onClick={() => onDateClick(i-startsFrom + 1)}>
                                {i-startsFrom + 1} 
                            </button>
                        );
                })}
                </div>
            </div>
        );
    }
    const container = document.getElementById('date-model-container');
    return container && props.isOpen ? createPortal(getPortalContent(), container) : null;
});

export default DatePickerModel;