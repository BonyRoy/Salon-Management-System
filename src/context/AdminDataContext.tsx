import { createContext, useContext, useMemo, useReducer } from 'react';
import type { Dispatch, ReactNode } from 'react';
import type {
  RegistryEntry,
  RegistryFormValues,
} from '../components/admin/customer-management/types';
import { getInitialRegistryEntries } from '../data/sampleData';

export type AdminDataState = {
  registryEntries: RegistryEntry[];
};

export type AdminDataAction =
  | { type: 'ADD_REGISTRY_ENTRY'; payload: RegistryEntry }
  | {
      type: 'UPDATE_REGISTRY_ENTRY';
      payload: { id: string; values: RegistryFormValues };
    }
  | { type: 'DELETE_REGISTRY_ENTRY'; payload: { id: string } };

const createInitialState = (): AdminDataState => ({
  registryEntries: getInitialRegistryEntries(),
});

const createId = (prefix: string) =>
  typeof crypto !== 'undefined' && 'randomUUID' in crypto
    ? `${prefix}-${crypto.randomUUID()}`
    : `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;

export const adminDataReducer = (
  state: AdminDataState,
  action: AdminDataAction,
): AdminDataState => {
  switch (action.type) {
    case 'ADD_REGISTRY_ENTRY':
      return {
        ...state,
        registryEntries: [action.payload, ...state.registryEntries],
      };
    case 'UPDATE_REGISTRY_ENTRY':
      return {
        ...state,
        registryEntries: state.registryEntries.map((entry) =>
          entry.id === action.payload.id
            ? { ...entry, ...action.payload.values }
            : entry,
        ),
      };
    case 'DELETE_REGISTRY_ENTRY':
      return {
        ...state,
        registryEntries: state.registryEntries.filter(
          (entry) => entry.id !== action.payload.id,
        ),
      };
    default:
      return state;
  }
};

type AdminDataContextValue = {
  state: AdminDataState;
  dispatch: Dispatch<AdminDataAction>;
  addRegistryEntry: (values: RegistryFormValues) => RegistryEntry;
  updateRegistryEntry: (id: string, values: RegistryFormValues) => void;
  deleteRegistryEntry: (id: string) => void;
};

const AdminDataContext = createContext<AdminDataContextValue | null>(null);

export const AdminDataProvider = ({ children }: { children: ReactNode }) => {
  const [state, dispatch] = useReducer(adminDataReducer, undefined, createInitialState);

  const value = useMemo<AdminDataContextValue>(() => {
    const addRegistryEntry = (values: RegistryFormValues) => {
      const entry: RegistryEntry = { id: createId('reg'), ...values };
      dispatch({ type: 'ADD_REGISTRY_ENTRY', payload: entry });
      return entry;
    };

    const updateRegistryEntry = (id: string, values: RegistryFormValues) => {
      dispatch({ type: 'UPDATE_REGISTRY_ENTRY', payload: { id, values } });
    };

    const deleteRegistryEntry = (id: string) => {
      dispatch({ type: 'DELETE_REGISTRY_ENTRY', payload: { id } });
    };

    return {
      state,
      dispatch,
      addRegistryEntry,
      updateRegistryEntry,
      deleteRegistryEntry,
    };
  }, [state]);

  return (
    <AdminDataContext.Provider value={value}>{children}</AdminDataContext.Provider>
  );
};

export const useAdminData = () => {
  const context = useContext(AdminDataContext);
  if (!context) {
    throw new Error('useAdminData must be used within AdminDataProvider');
  }
  return context;
};
