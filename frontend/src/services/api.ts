import axios from 'axios';
import type { Player } from '../types/Player';
import { config } from '../config';

const api = axios.create({
  baseURL: config.apiBaseUrl,
});

export interface PaginatedPlayersResponse {
  players: Player[];
  total: number;
  page: number;
  page_size: number;
  total_pages: number;
}

export interface GetPlayersParams {
  page?: number;
  page_size?: string; // '10', '25', '50', or 'all'
  sort_by?: string;
  sort_order?: 'asc' | 'desc';
}

export const getPlayers = async (params: GetPlayersParams = {}): Promise<PaginatedPlayersResponse> => {
  try {
    const requestParams = {
      page: params.page ?? 1,
      page_size: params.page_size ?? '25',
      sort_by: params.sort_by ?? 'hits',
      sort_order: params.sort_order ?? 'desc',
    };
    
    const response = await api.get<PaginatedPlayersResponse>('/players', {
      params: requestParams,
    });
    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      throw new Error(`Failed to fetch players: ${error.message}`);
    }
    throw new Error('An unexpected error occurred');
  }
};

export const getPlayerDescription = async (playerId: number): Promise<{ description: string }> => {
  try {
    const response = await api.get<{ description: string }>(`/players/${playerId}/description`);
    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      throw new Error(`Failed to fetch player description: ${error.message}`);
    }
    throw new Error('An unexpected error occurred');
  }
};

export const updatePlayer = async (playerId: number, updates: Partial<Player>): Promise<Player> => {
  try {
    const response = await api.put<Player>(`/players/${playerId}`, updates);
    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      throw new Error(`Failed to update player: ${error.message}`);
    }
    throw new Error('An unexpected error occurred');
  }
};

