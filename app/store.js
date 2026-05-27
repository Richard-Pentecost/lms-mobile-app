import AsyncStorage from '@react-native-async-storage/async-storage';
import { combineReducers, configureStore } from '@reduxjs/toolkit';
import {
  createNetworkMiddleware,
  createReducer as createNetworkReducer,
  offlineActionTypes,
} from 'react-native-offline';
import {
  FLUSH,
  PAUSE,
  PERSIST,
  PURGE,
  REGISTER,
  REHYDRATE,
  createTransform,
  persistReducer,
  persistStore,
} from 'redux-persist';
import authReducer from '../features/auth/authSlice';
import dataReducer from '../features/data/dataSlice';
import farmsReducer from '../features/farms/farmsSlice';
import randomNamesReducer from '../features/randomNames/randomNamesSlice';
import regionsReducer from '../features/regions/regionsSlice';
import { actions } from './actionRegistry';

const networkTransform = createTransform(
  (inboundState) => {
    const actionQueue = [];

    inboundState.actionQueue.forEach((action) => {
      if (typeof action === 'function') {
        actionQueue.push({
          function: action.meta.name,
          args: action.meta.args,
        });
      } else if (typeof action === 'object') {
        actionQueue.push(action);
      }
    });

    return { ...inboundState, actionQueue };
  },
  (outboundState) => {
    const actionQueue = [];

    outboundState.actionQueue.forEach((action) => {
      if (action.function) {
        const actionFunction = actions[action.function];
        if (actionFunction) {
          actionQueue.push(actionFunction(...action.args));
        } else {
          console.warn(`Unknown offline action: ${action.function}`);
        }
      } else {
        actionQueue.push(action);
      }
    });

    return { ...outboundState, actionQueue };
  },

  { whitelist: ['network'] }
);

const comparisonFn = (action, actionQueue) => {
  if (typeof action === 'function') {
    return actionQueue.find((queued) => {
      if (action.meta.name !== queued.meta?.name) return false;
      const actionArgs = action.meta.args?.[0];
      const queuedArgs = queued.meta?.args?.[0];
      if (actionArgs?.dataId && queuedArgs?.dataId) {
        return actionArgs.dataId === queuedArgs.dataId;
      }
      if (!actionArgs && !queuedArgs) return true;
      return false;
    });
  }
  return undefined;
};

const combinedReducer = combineReducers({
  authState: authReducer,
  farmsState: farmsReducer,
  dataState: dataReducer,
  regionsState: regionsReducer,
  randomNamesState: randomNamesReducer,
  network: createNetworkReducer(comparisonFn),
});

const rootReducer = (state, action) => {
  if (action.type === 'auth/logoutUser') {
    state = undefined;
  }
  return combinedReducer(state, action);
};

const persistConfig = {
  key: 'root',
  storage: AsyncStorage,
  transforms: [networkTransform],
};

const persistedReducer = persistReducer(persistConfig, rootReducer);

const networkMiddleware = createNetworkMiddleware({
  queueReleaseThrottle: 200,
});

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [
          FLUSH,
          REHYDRATE,
          PAUSE,
          PERSIST,
          PURGE,
          REGISTER,
          ...Object.keys(offlineActionTypes).map(
            (type) => `@@network-connectivity/${type}`
          ),
        ],
        ignoredPaths: ['network.actionQueue'],
      },
    }).prepend(networkMiddleware),
});

export const persistor = persistStore(store);
