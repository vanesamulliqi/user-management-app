import { useSelector, useDispatch, TypedUseSelectorHook } from 'react-redux';
import type { RootState, AppDispatch } from './store';

export const useAppDispatch = () => useDispatch<AppDispatch>(); 
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector; 

// Export actions from userSlice
export { 
  setLoading, 
  setUsers, 
  setError, 
  addUser, 
  updateUser, 
  deleteUser 
} from './userSlice';

// Export store
export { store } from './store';