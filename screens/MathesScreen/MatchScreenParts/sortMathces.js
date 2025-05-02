export const sortMatches = (matches) => {
    const statusOrder = {
        'running': 1,
        'not_started': 2,
    };

    return [...matches].sort((a, b) => {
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