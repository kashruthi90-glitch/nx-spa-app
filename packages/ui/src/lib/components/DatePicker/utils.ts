export const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thr', 'Fri', 'Sat'];

export function isLeapYear(year: number) {
    return year % 4 === 0
}

export function getMonthDateMap() {
    const d = new Date();
    const year = d.getFullYear();
    const isLeap = isLeapYear(year);
    const monthsDateMap = {
        'JANUARY': 31,
        'FEBRUARY': isLeap ? 29: 28,
        'MARCH': 31,
        'APRIL': 30,
        'MAY': 31,
        'JUNE': 30,
        'JULY': 31,
        'AUGUST': 31,
        'SEPTEMBER': 30,
        'OCTOBER': 31,
        'NOVEMBER': 30,
        'DECEMBER': 31
    }

    return monthsDateMap;
}

export function startDayOfTheMonth() {
    const d = new Date();
    const currentDay = d.getDay(); // 0-6 [sun, mon,...,sat]
    const curentDate = d.getDate();
    const remainingDays = curentDate % 7;
    console.log('remainingDays = ', remainingDays);

    if (remainingDays === 0) {
        // same day as current day
        return DAYS[currentDay];
    } else {
        if (remainingDays <= currentDay) {
            return DAYS[currentDay - remainingDays + 1];
        }
        const rem = remainingDays - currentDay
        const remDayArr = DAYS.slice(-rem);
        return remDayArr[0];
    }
}

export function getStartOfGivenMonth(month: number) {
    const d = new Date();
    const year = d.getFullYear();

    const newD = new Date(year, month, 1);
    return newD.getDay();
}

export function getStartDateOfTheWeek(d: Date) {
    const day = d.getDay();
    const currentDate = d.getDate();

    if (day === 0) {
        // its sunday. so start of the week will be previous monday
        return currentDate - 6;
    }
    return currentDate - day + 1; // sunday dont belong to this week so add +1
}