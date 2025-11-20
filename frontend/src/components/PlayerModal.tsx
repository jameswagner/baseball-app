import { useState, useEffect } from 'react';
import type { Player } from '../types/Player';
import { updatePlayer } from '../services/api';
import { usePlayerDescription } from '../hooks/usePlayerDescription';
import PlayerEditForm from './PlayerEditForm';

interface PlayerModalProps {
  player: Player | null;
  onClose: () => void;
  onPlayerUpdate?: (updatedPlayer: Player) => void;
}

const PlayerModal = ({ player, onClose, onPlayerUpdate }: PlayerModalProps) => {
  const [currentPlayer, setCurrentPlayer] = useState<Player | null>(player);
  const [isEditing, setIsEditing] = useState<boolean>(false);
  const [updateError, setUpdateError] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState<boolean>(false);

  // Use custom hook for player description
  const {
    description,
    loading: loadingDescription,
    error: descriptionError,
    refetch: refetchDescription,
  } = usePlayerDescription(currentPlayer?.id ?? null, !isEditing);

  // Update currentPlayer when player prop changes
  useEffect(() => {
    setCurrentPlayer(player);
    setIsEditing(false);
    setUpdateError(null);
  }, [player]);

  const handleSave = async (updates: Partial<Player>) => {
    if (!currentPlayer) return;

    setIsSaving(true);
    setUpdateError(null);

    try {
      // Clear description so it regenerates with new stats
      const updatesWithClearedDescription = { ...updates, description: null };
      const updatedPlayer = await updatePlayer(currentPlayer.id, updatesWithClearedDescription);
      setCurrentPlayer(updatedPlayer);
      setIsEditing(false);
      
      // Notify parent if callback provided
      if (onPlayerUpdate) {
        onPlayerUpdate(updatedPlayer);
      }

      // Refresh description since stats may have changed
      // Description was cleared, so backend will regenerate it with new stats
      await refetchDescription();
    } catch (error) {
      setUpdateError(error instanceof Error ? error.message : 'Failed to update player');
    } finally {
      setIsSaving(false);
    }
  };

  const handleCancel = () => {
    setIsEditing(false);
    setUpdateError(null);
    // Reset to original player data
    setCurrentPlayer(player);
  };

  if (!currentPlayer) {
    return null;
  }

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-[9999]"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-lg shadow-xl max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header with close button */}
        <div className="flex justify-between items-center p-6 border-b border-gray-200">
          <h2 className="text-3xl font-bold text-gray-900">{currentPlayer.player_name}</h2>
          <div className="flex items-center gap-3">
            {!isEditing && (
              <button
                onClick={() => setIsEditing(true)}
                className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-medium text-sm"
              >
                Edit
              </button>
            )}
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 text-2xl font-bold"
              aria-label="Close"
            >
              ×
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          {updateError && (
            <div className="mb-4 p-4 bg-red-50 rounded-lg border-l-4 border-red-500">
              <p className="text-sm text-red-600 font-medium">Error updating player</p>
              <p className="text-sm text-red-500 mt-1">{updateError}</p>
            </div>
          )}

          {isEditing ? (
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Edit Player Stats</h3>
              <PlayerEditForm
                player={currentPlayer}
                onSave={handleSave}
                onCancel={handleCancel}
              />
              {isSaving && (
                <div className="mt-4 flex items-center justify-center">
                  <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600"></div>
                  <span className="ml-3 text-gray-600">Saving...</span>
                </div>
              )}
            </div>
          ) : (
            <>
              {/* Position */}
              <div className="mb-6">
                <p className="text-lg text-gray-600">
                  <span className="font-semibold">Position:</span> {currentPlayer.position || 'N/A'}
                </p>
              </div>

              {/* Key Stats Grid */}
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-6">
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-sm text-gray-600 font-medium">Hits</p>
                  <p className="text-2xl font-bold text-gray-900">{currentPlayer.hits ?? '-'}</p>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-sm text-gray-600 font-medium">Home Runs</p>
                  <p className="text-2xl font-bold text-gray-900">{currentPlayer.home_runs ?? '-'}</p>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-sm text-gray-600 font-medium">AVG</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {currentPlayer.avg ? currentPlayer.avg.toFixed(3) : '-'}
                  </p>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-sm text-gray-600 font-medium">RBI</p>
                  <p className="text-2xl font-bold text-gray-900">{currentPlayer.rbi ?? '-'}</p>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-sm text-gray-600 font-medium">Games</p>
                  <p className="text-2xl font-bold text-gray-900">{currentPlayer.games ?? '-'}</p>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-sm text-gray-600 font-medium">Runs</p>
                  <p className="text-2xl font-bold text-gray-900">{currentPlayer.runs ?? '-'}</p>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-sm text-gray-600 font-medium">At-Bat</p>
                  <p className="text-2xl font-bold text-gray-900">{currentPlayer.at_bat ?? '-'}</p>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-sm text-gray-600 font-medium">Doubles</p>
                  <p className="text-2xl font-bold text-gray-900">{currentPlayer.doubles ?? '-'}</p>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-sm text-gray-600 font-medium">Triples</p>
                  <p className="text-2xl font-bold text-gray-900">{currentPlayer.triples ?? '-'}</p>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-sm text-gray-600 font-medium">Walks</p>
                  <p className="text-2xl font-bold text-gray-900">{currentPlayer.walks ?? '-'}</p>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-sm text-gray-600 font-medium">Strikeouts</p>
                  <p className="text-2xl font-bold text-gray-900">{currentPlayer.strikeouts ?? '-'}</p>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-sm text-gray-600 font-medium">Stolen Bases</p>
                  <p className="text-2xl font-bold text-gray-900">{currentPlayer.stolen_bases ?? '-'}</p>
                </div>
              </div>

              {/* Advanced Stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                <div className="bg-blue-50 p-4 rounded-lg">
                  <p className="text-sm text-blue-600 font-medium">OBP</p>
                  <p className="text-xl font-bold text-blue-900">
                    {currentPlayer.obp ? currentPlayer.obp.toFixed(3) : '-'}
                  </p>
                </div>
                <div className="bg-blue-50 p-4 rounded-lg">
                  <p className="text-sm text-blue-600 font-medium">SLG</p>
                  <p className="text-xl font-bold text-blue-900">
                    {currentPlayer.slg ? currentPlayer.slg.toFixed(3) : '-'}
                  </p>
                </div>
                <div className="bg-blue-50 p-4 rounded-lg">
                  <p className="text-sm text-blue-600 font-medium">OPS</p>
                  <p className="text-xl font-bold text-blue-900">
                    {currentPlayer.ops ? currentPlayer.ops.toFixed(3) : '-'}
                  </p>
                </div>
                <div className="bg-blue-50 p-4 rounded-lg">
                  <p className="text-sm text-blue-600 font-medium">Caught Stealing</p>
                  <p className="text-xl font-bold text-blue-900">{currentPlayer.caught_stealing ?? '-'}</p>
                </div>
              </div>
            </>
          )}

          {/* Player Summary Section - only show when not editing */}
          {!isEditing && (
            <div className="mt-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Player Summary</h3>
              
              {loadingDescription && (
                <div className="flex items-center justify-center p-6 bg-gray-50 rounded-lg border-l-4 border-blue-500">
                  <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600"></div>
                  <span className="ml-3 text-gray-600">Loading description...</span>
                </div>
              )}

              {descriptionError && (
                <div className="p-4 bg-red-50 rounded-lg border-l-4 border-red-500">
                  <p className="text-sm text-red-600 font-medium">Error loading description</p>
                  <p className="text-sm text-red-500 mt-1">{descriptionError}</p>
                </div>
              )}

              {!loadingDescription && !descriptionError && description && (
                <div className="p-4 bg-gray-50 rounded-lg border-l-4 border-blue-500">
                  <p className="text-gray-900 italic">{description}</p>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer with close button */}
        {!isEditing && (
          <div className="p-6 border-t border-gray-200 flex justify-end">
            <button
              onClick={onClose}
              className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
            >
              Close
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default PlayerModal;

