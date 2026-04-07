import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { APP_CONFIG } from "../config/env.js";
import {
  createGame,
  getGame,
  getLeaderboard,
  revealGameCells,
} from "../services/gameApi.js";

export const hydrateSession = createAsyncThunk(
  "game/hydrateSession",
  async (_, { rejectWithValue }) => {
    const savedSessionId = localStorage.getItem(APP_CONFIG.storageKey);

    if (!savedSessionId) {
      return null;
    }

    try {
      return await getGame(savedSessionId);
    } catch (error) {
      localStorage.removeItem(APP_CONFIG.storageKey);
      return rejectWithValue(error.message);
    }
  },
);

export const startGame = createAsyncThunk(
  "game/startGame",
  async (playerName, { rejectWithValue }) => {
    try {
      const response = await createGame(playerName);

      localStorage.setItem(APP_CONFIG.storageKey, response.id);
      return response;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  },
);

export const revealCells = createAsyncThunk(
  "game/revealCells",
  async (positions, { getState, rejectWithValue }) => {
    const gameId = getState().game.session?.id;

    try {
      return await revealGameCells(gameId, positions);
    } catch (error) {
      return rejectWithValue(error.message);
    }
  },
);

export const fetchLeaderboard = createAsyncThunk(
  "game/fetchLeaderboard",
  async (_, { rejectWithValue }) => {
    try {
      return await getLeaderboard();
    } catch (error) {
      return rejectWithValue(error.message);
    }
  },
);

const initialState = {
  session: null,
  leaderboard: [],
  selectedCells: [],
  status: "idle",
  leaderboardStatus: "idle",
  error: null,
  restoredSessionChecked: false,
};

const gameSlice = createSlice({
  name: "game",
  initialState,
  reducers: {
    toggleCellSelection(state, action) {
      const index = action.payload;
      const cell = state.session?.revealedCells?.[index];

      if (!state.session || state.session.status === "finished" || cell) {
        return;
      }

      if (state.selectedCells.includes(index)) {
        state.selectedCells = state.selectedCells.filter((value) => value !== index);
        return;
      }

      if (state.selectedCells.length === 3) {
        return;
      }

      state.selectedCells.push(index);
    },
    clearSelection(state) {
      state.selectedCells = [];
    },
    resetCurrentGame(state) {
      localStorage.removeItem(APP_CONFIG.storageKey);
      state.session = null;
      state.selectedCells = [];
      state.error = null;
      state.status = "idle";
      state.leaderboard = [];
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(hydrateSession.pending, (state) => {
        state.status = "loading";
      })
      .addCase(hydrateSession.fulfilled, (state, action) => {
        state.session = action.payload;
        state.status = "idle";
        state.restoredSessionChecked = true;
      })
      .addCase(hydrateSession.rejected, (state) => {
        state.session = null;
        state.status = "idle";
        state.restoredSessionChecked = true;
      })
      .addCase(startGame.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(startGame.fulfilled, (state, action) => {
        state.session = action.payload;
        state.selectedCells = [];
        state.status = "idle";
      })
      .addCase(startGame.rejected, (state, action) => {
        state.status = "idle";
        state.error = action.payload;
      })
      .addCase(revealCells.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(revealCells.fulfilled, (state, action) => {
        state.session = action.payload;
        state.selectedCells = [];
        state.status = "idle";
      })
      .addCase(revealCells.rejected, (state, action) => {
        state.status = "idle";
        state.error = action.payload;
      })
      .addCase(fetchLeaderboard.pending, (state) => {
        state.leaderboardStatus = "loading";
      })
      .addCase(fetchLeaderboard.fulfilled, (state, action) => {
        state.leaderboard = action.payload.entries;
        state.leaderboardStatus = "idle";
      })
      .addCase(fetchLeaderboard.rejected, (state, action) => {
        state.leaderboardStatus = "idle";
        state.error = action.payload;
      });
  },
});

export const { toggleCellSelection, clearSelection, resetCurrentGame } =
  gameSlice.actions;

export default gameSlice.reducer;
