import React, { useState, useEffect } from 'react';
import { Box } from '@mui/material';

const LoadingBoundary = ({ children, loading, fallback }) => {
    const [showContent, setShowContent] = useState(false);

    useEffect(() => {
        if (!loading) {
            // Small delay to prevent flash of content
            const timer = setTimeout(() => {
                setShowContent(true);
            }, 50);
            return () => clearTimeout(timer);
        } else {
            setShowContent(false);
        }
    }, [loading]);

    if (loading || !showContent) {
        return fallback || (
            <Box 
                className="loading-wrapper"
                display="flex" 
                justifyContent="center" 
                alignItems="center" 
                minHeight="100vh"
            >
                Loading...
            </Box>
        );
    }

    return (
        <Box
            sx={{
                opacity: showContent ? 1 : 0,
                transition: 'opacity 0.2s ease-in-out'
            }}
        >
            {children}
        </Box>
    );
};

export default LoadingBoundary;
