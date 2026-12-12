import { useSyncExternalStore } from 'react';
import { onlineManager } from '@tanstack/react-query';

const getIsOnline = () => onlineManager.isOnline();

const useIsOnline = () =>
  useSyncExternalStore(onlineManager.subscribe, getIsOnline);

export default useIsOnline;
