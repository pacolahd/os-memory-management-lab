'use client'

import { useMemo } from 'react'

// ============================================
// FORMATTING HOOKS
// ============================================

/**
 * Hook for formatting values for display
 */
export function useSimulationFormatters() {

    /**
     * Format bytes for display (with units)
     */
    const formatBytes = useMemo(() => (bytes: number): string => {
        if (bytes === 0) return '0 Bytes'

        const k = 1024
        const sizes = ['Bytes', 'KB', 'MB']
        const i = Math.floor(Math.log(bytes) / Math.log(k))

        if (i === 0) {
            return `${bytes} ${sizes[i]}`
        }

        return `${(bytes / Math.pow(k, i)).toFixed(2)} ${sizes[i]}`
    }, [])

    /**
     * Format time for display
     */
    const formatTime = useMemo(() => (time: number): string => {
        return `${time} ${time === 1 ? 'unit' : 'units'}`
    }, [])

    /**
     * Format percentage for display
     */
    const formatPercentage = useMemo(() => (value: number): string => {
        return `${value.toFixed(2)}%`
    }, [])

    /**
     * Format decimal number
     */
    const formatDecimal = useMemo(() => (value: number, decimals: number = 2): string => {
        return value.toFixed(decimals)
    }, [])

    /**
     * Format throughput rate
     */
    const formatThroughput = useMemo(() => (throughput: number): string => {
        return `${throughput.toFixed(4)} jobs/unit`
    }, [])

    /**
     * Format algorithm name
     */
    const formatAlgorithm = useMemo(() => (algorithm: string): string => {
        return algorithm
            .split('-')
            .map(word => word.charAt(0).toUpperCase() + word.slice(1))
            .join('-')
    }, [])

    /**
     * Format state for display
     */
    const formatState = useMemo(() => (state: string): string => {
        return state.charAt(0).toUpperCase() + state.slice(1)
    }, [])

    /**
     * Get color for memory utilization
     */
    const getUtilizationColor = useMemo(() => (utilization: number): string => {
        if (utilization >= 80) return 'text-red-500'
        if (utilization >= 50) return 'text-yellow-500'
        return 'text-green-500'
    }, [])

    /**
     * Get color for queue length
     */
    const getQueueLengthColor = useMemo(() => (length: number): string => {
        if (length > 15) return 'text-red-500'
        if (length > 8) return 'text-yellow-500'
        return 'text-green-500'
    }, [])

    /**
     * Get color for wait time
     */
    const getWaitTimeColor = useMemo(() => (waitTime: number): string => {
        if (waitTime > 10) return 'text-red-500'
        if (waitTime > 5) return 'text-yellow-500'
        return 'text-green-500'
    }, [])

    /**
     * Get status badge color
     */
    const getStatusColor = useMemo(() => (state: string): string => {
        switch (state) {
            case 'running':
                return 'bg-green-100 text-green-800 border-green-300'
            case 'paused':
                return 'bg-yellow-100 text-yellow-800 border-yellow-300'
            case 'completed':
                return 'bg-blue-100 text-blue-800 border-blue-300'
            case 'idle':
                return 'bg-gray-100 text-gray-800 border-gray-300'
            default:
                return 'bg-gray-100 text-gray-800 border-gray-300'
        }
    }, [])

    return {
        formatBytes,
        formatTime,
        formatPercentage,
        formatDecimal,
        formatThroughput,
        formatAlgorithm,
        formatState,
        getUtilizationColor,
        getQueueLengthColor,
        getWaitTimeColor,
        getStatusColor
    }
}