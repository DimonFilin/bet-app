export const handleRefresh = async (
    setIsRefreshing,
    setPage,
    seamlessUpdateMatches,
    fetchUserBets,
    selectedGame,
    selectedPeriod
) => {
    setIsRefreshing(true);
    setPage(1);
    
    await seamlessUpdateMatches();
    await fetchUserBets();
    
    setIsRefreshing(false);
};

export const handleLoadMore = (
    isLoadingMore,
    hasMore,
    currentPage,
    fetchMatches,
    setPage
) => {
    if (!isLoadingMore && hasMore) {
        const nextPage = currentPage + 1;
        fetchMatches(nextPage);
        setPage(nextPage);
    }
};

// export const handleSort = (matches, sortOrder, setMatches, setSortOrder) => {
//     const sorted = [...matches].sort((a, b) => {
//         const dateA = new Date(a.date);
//         const dateB = new Date(b.date);
//         return sortOrder === 'desc' ? dateA - dateB : dateB - dateA;
//     });
//     setMatches(sorted);
//     setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
// }; 