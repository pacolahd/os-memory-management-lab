'use client'

import { useState, useCallback, useEffect, useRef } from 'react'
import { Algorithm, SimulationContext, SimulationSpeed } from "@/types/intex"
import {
    createSimulationContext,
    stepSimulation,
    resetSimulation as resetSimulationContext,
    changeAlgorithm as changeSimulationAlgorithm,
    runSimulationToCompletion,
    getSimulationStatus
} from '@/lib/simulation'

// ============================================
// MAIN SIMULATION HOOK
// ============================================

/**
 * Main hook for managing simulation state and controls
 * This is the primary interface between UI and simulation logic
 */
export function useSimulation(initialAlgorithm: Algorithm = 'first-fit') {
    // Simulation context state
    const [context, setContext] = useState<SimulationContext>(() =>
        createSimulationContext(initialAlgorithm)
    )

    // Auto-run interval reference
    const intervalRef = useRef<NodeJS.Timeout | null>(null)

    // Speed settings (in milliseconds per step)
    const speedSettings: Record<SimulationSpeed, number> = {
        slow: 1000,   // 1 second per step
        medium: 500,  // 0.5 seconds per step
        fast: 200     // 0.2 seconds per step
    }

    // ============================================
    // CONTROL FUNCTIONS
    // ============================================

    /**
     * Execute one simulation step
     */
    const step = useCallback(() => {
        setContext(currentContext => {
            if (currentContext.state === 'completed') {
                return currentContext
            }
            return stepSimulation(currentContext)
        })
    }, [])

    /**
     * Start auto-running the simulation
     */
    const start = useCallback(() => {
        setContext(currentContext => ({
            ...currentContext,
            state: 'running'
        }))
    }, [])

    /**
     * Pause the simulation
     */
    const pause = useCallback(() => {
        setContext(currentContext => ({
            ...currentContext,
            state: 'paused'
        }))
    }, [])

    /**
     * Reset simulation to initial state
     */
    const reset = useCallback(() => {
        setContext(currentContext => resetSimulationContext(currentContext))
    }, [])

    /**
     * Change algorithm (First-Fit or Best-Fit)
     * This resets the simulation
     */
    const setAlgorithm = useCallback((newAlgorithm: Algorithm) => {
        setContext(currentContext => changeSimulationAlgorithm(currentContext, newAlgorithm))
    }, [])

    /**
     * Change simulation speed
     */
    const setSpeed = useCallback((newSpeed: SimulationSpeed) => {
        setContext(currentContext => ({
            ...currentContext,
            speed: newSpeed
        }))
    }, [])

    /**
     * Run simulation to completion (all at once)
     */
    const runToCompletion = useCallback(() => {
        setContext(currentContext => {
            const completedContext = runSimulationToCompletion(currentContext)
            return {
                ...completedContext,
                state: 'completed'
            }
        })
    }, [])

    // ============================================
    // AUTO-RUN EFFECT
    // ============================================

    /**
     * Handle auto-stepping when simulation is running
     */
    useEffect(() => {
        // Clear any existing interval
        if (intervalRef.current) {
            clearInterval(intervalRef.current)
            intervalRef.current = null
        }

        // Set up new interval if running
        if (context.state === 'running') {
            const delay = speedSettings[context.speed]

            intervalRef.current = setInterval(() => {
                setContext(currentContext => {
                    // Stop if completed
                    if (currentContext.state === 'completed') {
                        return currentContext
                    }

                    // Execute step
                    const nextContext = stepSimulation(currentContext)

                    // If simulation just completed, pause automatically
                    if (nextContext.state === 'completed') {
                        return nextContext
                    }

                    return nextContext
                })
            }, delay)
        }

        // Cleanup on unmount or state change
        return () => {
            if (intervalRef.current) {
                clearInterval(intervalRef.current)
                intervalRef.current = null
            }
        }
    }, [context.state, context.speed, speedSettings])

    // ============================================
    // DERIVED STATE
    // ============================================

    const status = getSimulationStatus(context)

    const isRunning = context.state === 'running'
    const isPaused = context.state === 'paused'
    const isCompleted = context.state === 'completed'
    const isIdle = context.state === 'idle'

    const canStep = !isCompleted
    const canStart = !isRunning && !isCompleted
    const canPause = isRunning
    const canReset = context.currentTime > 0 || isCompleted

    // ============================================
    // RETURN INTERFACE
    // ============================================

    return {
        // Core simulation data
        memoryBlocks: context.memoryBlocks,
        jobStream: context.jobStream,
        runningJobs: context.runningJobs,
        waitingQueue: context.waitingQueue,
        completedJobs: context.completedJobs,

        // Current state
        currentTime: context.currentTime,
        algorithm: context.algorithm,
        speed: context.speed,
        state: context.state,

        // Statistics
        statistics: context.statistics,
        events: context.events,

        // Status info
        status,
        isRunning,
        isPaused,
        isCompleted,
        isIdle,

        // Control capabilities
        canStep,
        canStart,
        canPause,
        canReset,

        // Control functions
        step,
        start,
        pause,
        reset,
        setAlgorithm,
        setSpeed,
        runToCompletion,

        // Raw context (for advanced use)
        context
    }
}