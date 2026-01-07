import { memo, useCallback } from 'react';

// Higher-order component to prevent unnecessary re-renders
export const withMemoization = (Component) => {
    return memo(Component, (prevProps, nextProps) => {
        // Custom comparison logic - only re-render if props actually changed
        return JSON.stringify(prevProps) === JSON.stringify(nextProps);
    });
};

// Performance wrapper for stable references
export const useStableCallback = (callback, deps) => {
    const stableCallback = useCallback(callback, deps);
    return stableCallback;
};

export default {
    withMemoization,
    useStableCallback
};
