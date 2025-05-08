import { format, addDays, startOfWeek, endOfWeek } from 'date-fns';

export const getDateRange = period => {
    const today = new Date();
    const tomorrow = addDays(today, 1);
    const aftertomorrow = addDays(today, 2);

    switch (period) {
        case 'today':
            return {
                from: format(today, 'yyyy-MM-dd'),
                to: format(tomorrow, 'yyyy-MM-dd'),
            };
        case 'tomorrow':
            return {
                from: format(tomorrow, 'yyyy-MM-dd'),
                to: format(aftertomorrow, 'yyyy-MM-dd'),
            };
        case 'week':
            return {
                from: format(startOfWeek(today), 'yyyy-MM-dd'),
                to: format(endOfWeek(today), 'yyyy-MM-dd'),
            };
        default:
            return {
                from: format(addDays(today, -1), 'yyyy-MM-dd'),
                to: format(today, 'yyyy-MM-dd'),
            };
    }
};
