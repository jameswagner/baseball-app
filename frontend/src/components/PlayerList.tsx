import { useState, useEffect, useMemo } from 'react';
import type { Player } from '../types/Player';
import { getPlayers, type GetPlayersParams } from '../services/api';
import PlayerModal from './PlayerModal';

type SortableField = 
  | 'player_name' | 'position' | 'games' | 'at_bat' | 'runs' | 'hits'
  | 'doubles' | 'triples' | 'home_runs' | 'rbi' | 'walks' | 'strikeouts'
  | 'stolen_bases' | 'caught_stealing' | 'avg' | 'obp' | 'slg' | 'ops';

type SortOrder = 'asc' | 'desc';

interface ColumnConfig {
  key: string;
  label: string;
  field?: SortableField;
  render?: (player: Player, index: number) => React.ReactNode;
}

const PlayerList = () => {
  const [selectedPlayer, setSelectedPlayer] = useState<Player | null>(null);
  const [page, setPage] = useState<number>(1);
  const [pageSize, setPageSize] = useState<string>('25');
  const [sortBy, setSortBy] = useState<SortableField>('hits');
  const [sortOrder, setSortOrder] = useState<SortOrder>('desc');

  // Calculate starting rank for current page
  const getStartRank = () => {
    if (pageSize === 'all') {
      // When showing all, rank 1 is always the first item
      return 1;
    }
    // Calculate starting rank based on page and page size
    return (page - 1) * parseInt(pageSize) + 1;
  };

  // Determine if current sort field is numeric (has meaningful rank)
  const isNumericSort = (): boolean => {
    const numericFields: SortableField[] = [
      'games', 'at_bat', 'runs', 'hits', 'doubles', 'triples',
      'home_runs', 'rbi', 'walks', 'strikeouts', 'stolen_bases',
      'caught_stealing', 'avg', 'obp', 'slg', 'ops'
    ];
    return numericFields.includes(sortBy);
  };

  const getRankForPlayer = (index: number) => {
    // For non-numeric sorts (name, position), just show row number
    if (!isNumericSort()) {
      return getStartRank() + index;
    }

    // For numeric sorts, calculate meaningful rank
    if (total === 0) {
      // If total not loaded yet, return index + 1 as fallback
      return index + 1;
    }
    
    const startRank = getStartRank();
    if (sortOrder === 'asc') {
      // When sorting ascending (lowest to highest), rank should be descending
      // First item (lowest) gets highest rank, last item (highest) gets rank 1
      // For page 1 with 25 items out of 100 total:
      // - First item (index 0) should get rank 100
      // - Last item (index 24) should get rank 76
      return total - (startRank + index) + 1;
    } else {
      // When sorting descending (highest to lowest), rank 1 = first item
      // For page 1: first item (index 0) gets rank 1, second (index 1) gets rank 2, etc.
      return startRank + index;
    }
  };

  const [players, setPlayers] = useState<Player[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [total, setTotal] = useState<number>(0);
  const [totalPages, setTotalPages] = useState<number>(1);

  // Get column header label based on sort type
  const getRankColumnLabel = (): string => {
    return isNumericSort() ? 'Rank' : '#';
  };

  // Column configuration
  const columns: ColumnConfig[] = useMemo(() => [
    { 
      key: 'rank', 
      label: getRankColumnLabel(), 
      render: (_, index) => getRankForPlayer(index)
    },
    { key: 'name', label: 'Name', field: 'player_name' },
    { key: 'position', label: 'Position', field: 'position' },
    { key: 'hits', label: 'Hits', field: 'hits' },
    { key: 'home_runs', label: 'Home Runs', field: 'home_runs' },
    { key: 'avg', label: 'AVG', field: 'avg', render: (player) => player.avg ? player.avg.toFixed(3) : '-' },
    { key: 'rbi', label: 'RBI', field: 'rbi' },
  ], [sortBy, total, page, pageSize, sortOrder]);

  // Reset to page 1 when sort or page size changes
  useEffect(() => {
    setPage(1);
  }, [sortBy, sortOrder, pageSize]);

  // Fetch players when parameters change
  useEffect(() => {
    const fetchPlayers = async () => {
      setLoading(true);
      setError(null);
      
      try {
        const params: GetPlayersParams = {
          page,
          page_size: pageSize,
          sort_by: sortBy,
          sort_order: sortOrder,
        };
        
        const response = await getPlayers(params);
        setPlayers(response.players);
        setTotal(response.total);
        setTotalPages(response.total_pages);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch players');
        setPlayers([]);
      } finally {
        setLoading(false);
      }
    };

    fetchPlayers();
  }, [page, pageSize, sortBy, sortOrder]);

  const handleSort = (field: SortableField) => {
    if (sortBy === field) {
      // Toggle sort order if clicking same field
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      // Set new field with default desc order
      setSortBy(field);
      setSortOrder('desc');
    }
  };

  const handlePageSizeChange = (newSize: string) => {
    setPageSize(newSize);
    setPage(1);
  };

  const handlePageChange = (newPage: number) => {
    setPage(newPage);
    // Scroll to top when page changes
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderSortIcon = (field: SortableField) => {
    if (sortBy !== field) {
      return (
        <span className="ml-1 text-gray-400">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4 4" />
          </svg>
        </span>
      );
    }
    
    if (sortOrder === 'asc') {
      return (
        <span className="ml-1 text-white">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
          </svg>
        </span>
      );
    } else {
      return (
        <span className="ml-1 text-white">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </span>
      );
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
          <p className="font-bold">Error</p>
          <p>{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-6 flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <h1 className="text-3xl font-bold">Baseball Players</h1>
        
        {/* Page Size Selector */}
        <div className="flex items-center gap-2">
          <label htmlFor="pageSize" className="text-sm font-medium text-gray-700">
            Show:
          </label>
          <select
            id="pageSize"
            value={pageSize}
            onChange={(e) => handlePageSizeChange(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
          >
            <option value="10">10</option>
            <option value="25">25</option>
            <option value="50">50</option>
            <option value="all">All</option>
          </select>
        </div>
      </div>

      <div className="overflow-x-auto shadow-lg rounded-lg mb-6">
        <table className="min-w-full bg-white border-collapse">
          <thead className="bg-gradient-to-r from-blue-600 to-blue-700 text-white">
            <tr>
              {columns.map((column) => (
                <th
                  key={column.key}
                  className={`px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider border-b border-blue-800 ${
                    column.field ? 'cursor-pointer hover:bg-blue-800 transition-colors' : ''
                  }`}
                  onClick={() => column.field && handleSort(column.field)}
                >
                  <div className="flex items-center">
                    {column.label}
                    {column.field && renderSortIcon(column.field)}
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {players.map((player, index) => (
              <tr
                key={player.id}
                onClick={() => setSelectedPlayer(player)}
                className="cursor-pointer hover:bg-blue-50 active:bg-blue-100 transition-colors duration-150 border-b border-gray-200"
              >
                {columns.map((column) => (
                  <td
                    key={column.key}
                    className="px-6 py-4 whitespace-nowrap text-sm text-gray-700 font-medium"
                  >
                    {column.render
                      ? column.render(player, index)
                      : column.field
                      ? (player[column.field] ?? '-')
                      : '-'}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination Controls */}
      {pageSize !== 'all' && totalPages > 1 && (
        <div className="flex items-center justify-between bg-white px-4 py-3 border-t border-gray-200 rounded-lg">
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-700">
              Showing {getStartRank()} to {Math.min(getStartRank() + players.length - 1, total)} of {total} players
            </span>
          </div>
          
          <div className="flex items-center gap-2">
            <button
              onClick={() => handlePageChange(page - 1)}
              disabled={page === 1}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                page === 1
                  ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                  : 'bg-blue-600 text-white hover:bg-blue-700'
              }`}
            >
              Previous
            </button>
            
            <div className="flex items-center gap-1">
              {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                let pageNum: number;
                if (totalPages <= 5) {
                  pageNum = i + 1;
                } else if (page <= 3) {
                  pageNum = i + 1;
                } else if (page >= totalPages - 2) {
                  pageNum = totalPages - 4 + i;
                } else {
                  pageNum = page - 2 + i;
                }
                
                return (
                  <button
                    key={pageNum}
                    onClick={() => handlePageChange(pageNum)}
                    className={`px-3 py-2 rounded-lg font-medium transition-colors ${
                      page === pageNum
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                    }`}
                  >
                    {pageNum}
                  </button>
                );
              })}
            </div>
            
            <button
              onClick={() => handlePageChange(page + 1)}
              disabled={page === totalPages}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                page === totalPages
                  ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                  : 'bg-blue-600 text-white hover:bg-blue-700'
              }`}
            >
              Next
            </button>
          </div>
        </div>
      )}

      {selectedPlayer && (
        <PlayerModal
          player={selectedPlayer}
          onClose={() => setSelectedPlayer(null)}
          onPlayerUpdate={(updatedPlayer) => {
            // Update the selected player so the modal shows the updated data
            setSelectedPlayer(updatedPlayer);
            // Refetch players to get updated list (in case sorting changed)
            // This will happen automatically via the useEffect when state changes
          }}
        />
      )}
    </div>
  );
};

export default PlayerList;
