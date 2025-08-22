import { useEffect, useState } from 'react';

/**
 * Custom hook to manage offline data entry and synchronization.
 * Uses IndexedDB or localStorage for offline storage.
 * Syncs data with server when online.
 */
const useOfflineSync = () => {
  const [syncStatus, setSyncStatus] = useState('idle'); // idle, syncing, error
  const [error, setError] = useState(null);

  // Placeholder for offline data queue
  const OFFLINE_QUEUE_KEY = 'offlineDataQueue';

  // Helper to get queue from localStorage
  const getQueue = () => {
    try {
      const queue = localStorage.getItem(OFFLINE_QUEUE_KEY);
      return queue ? JSON.parse(queue) : [];
    } catch {
      return [];
    }
  };

  // Helper to set queue to localStorage
  const setQueue = (queue) => {
    localStorage.setItem(OFFLINE_QUEUE_KEY, JSON.stringify(queue));
  };

  // Add data to offline queue
  const addToQueue = (data) => {
    const queue = getQueue();
    queue.push(data);
    setQueue(queue);
  };

  // Sync function to send queued data to server
  const syncData = async () => {
    const queue = getQueue();
    if (queue.length === 0) return;

    setSyncStatus('syncing');
    setError(null);

    try {
      // Example: send each queued item to server
      for (const item of queue) {
        // Replace with actual API call
        await fetch('/api/v1/sync', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(item),
        });
      }
      // Clear queue on success
      setQueue([]);
      setSyncStatus('idle');
    } catch (err) {
      setError('Sync failed. Will retry later.');
      setSyncStatus('error');
    }
  };

  // Effect to trigger sync on network status change
  useEffect(() => {
    const handleOnline = () => {
      syncData();
    };
    window.addEventListener('online', handleOnline);
    return () => {
      window.removeEventListener('online', handleOnline);
    };
  }, []);

  return { syncStatus, error, addToQueue, syncData };
};

export default useOfflineSync;
