import { format, addDays, startOfWeek, endOfWeek, subDays } from 'date-fns';

export const getDateRange = period => {
    const today = new Date();
    const tomorrow = addDays(today, 1);
    const aftertomorrow = addDays(today, 2);
    const yesterday = subDays(today, 1);

    const weekStart = startOfWeek(today, { weekStartsOn: 1 });
    const weekEnd = endOfWeek(today, { weekStartsOn: 1 });

    switch (period) {
        case 'today':
            return {
                from: yesterday,
                to: tomorrow,
            };
        case 'tomorrow':
            return {
                from: today,
                to: aftertomorrow,
            };
        case 'week':
            return {
                from: weekStart,
                to: weekEnd,
            };
        default:
            return {
                from: format(yesterday, 'yyyy-MM-dd'),
                to: format(today, 'yyyy-MM-dd'),
            };
    }
};
