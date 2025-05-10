import { isWithinInterval, parseISO, startOfDay, endOfDay, startOfWeek, endOfWeek, format } from 'date-fns';

export const sortMatches = (matches, selectedPeriod) => {
    const statusOrder = {
        running: 1,
        not_started: 2,
    };

    const filteredMatches = matches.filter(match => {
        if (!match.time) return false;

        const matchDate = parseISO(match.time);
        const today = new Date();
        const todayEnd = endOfDay(today);

        const tomorrow = new Date(today);
        tomorrow.setDate(tomorrow.getDate() + 1);
        const tomorrowStart = startOfDay(tomorrow);

        const afterTomorrow = new Date(tomorrow);
        afterTomorrow.setDate(afterTomorrow.getDate() + 1);
        const afterTomorrowStart = startOfDay(afterTomorrow);

        const yesterday = new Date(today);
        yesterday.setDate(yesterday.getDate() - 1);
        const yesterdayStart = startOfDay(yesterday);

        const weekStart = startOfWeek(today, { weekStartsOn: 1 });
        const weekEnd = endOfWeek(today, { weekStartsOn: 1 });

        const matchDateUTC = new Date(matchDate.getTime() + matchDate.getTimezoneOffset() * 60000);
        const weekStartUTC = new Date(weekStart.getTime() + weekStart.getTimezoneOffset() * 60000);
        const weekEndUTC = new Date(weekEnd.getTime() + weekEnd.getTimezoneOffset() * 60000);

        switch (selectedPeriod) {
            case 'today':
                return isWithinInterval(matchDate, {
                    start: yesterdayStart,
                    end: todayEnd,
                });
            case 'tomorrow':
                return isWithinInterval(matchDate, {
                    start: tomorrowStart,
                    end: afterTomorrowStart,
                });
            case 'week':
                return isWithinInterval(matchDateUTC, {
                    start: weekStartUTC,
                    end: weekEndUTC,
                });
            default:
                return true;
        }
    });

    return [...filteredMatches].sort((a, b) => {
        const statusA = statusOrder[a.status?.toLowerCase()] || 3;
        const statusB = statusOrder[b.status?.toLowerCase()] || 3;

        if (statusA !== statusB) {
            return statusA - statusB;
        }

        const timeA = new Date(a.time || 0).getTime();
        const timeB = new Date(b.time || 0).getTime();

        return timeA - timeB;
    });
};
