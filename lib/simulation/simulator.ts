import { SimulationContext, Algorithm, SimulationState, Job, MemoryBlock } from '@/types/intex'
import { getInitialJobs, cloneJobs } from '@/lib/data/jobs'
import { getInitialMemoryBlocks, cloneMemoryBlocks } from '@/lib/data/memoryBlocks'
import {
    createInitialStatistics,
    updateOnJobCompletion,
    recordQueueLength,
    recordMemoryUtilization,
    recordThroughput,
    calculateFinalStatistics
} from './statistics'
import { simulationStep, isSimulationComplete } from './eventHandler'

// ============================================
// MAIN SIMULATION ORCHESTRATOR
// ============================================

/**
 * Create initial simulation context
 * Sets up all data structures for a new simulation
 */
export function createSimulationContext(algorithm: Algorithm): SimulationContext {
    return {
        // Core data
        memoryBlocks: getInitialMemoryBlocks(algorithm),
        jobStream: getInitialJobs(),
        runningJobs: [],
        waitingQueue: [],
        completedJobs: [],

        // State
        currentTime: 0,
        state: 'idle',
        algorithm,
        speed: 'medium',

        // Statistics
        statistics: createInitialStatistics(),
        events: []
    }
}

/**
 * Reset simulation to initial state
 * Useful for "Reset" button functionality
 */
export function resetSimulation(context: SimulationContext): SimulationContext {
    return createSimulationContext(context.algorithm)
}

/**
 * Change algorithm and reset simulation
 * Used when user switches between First-Fit and Best-Fit
 */
export function changeAlgorithm(
    context: SimulationContext,
    newAlgorithm: Algorithm
): SimulationContext {
    return createSimulationContext(newAlgorithm)
}

/**
 * Execute one step of the simulation
 * This is called when user clicks "Step" or automatically when running
 *
 * @returns Updated simulation context
 */
export function stepSimulation(context: SimulationContext): SimulationContext {
    // Check if simulation is already complete
    if (isSimulationComplete(
        context.jobStream,
        context.runningJobs,
        context.waitingQueue
    )) {
        // Calculate final statistics
        calculateFinalStatistics(
            context.statistics,
            context.currentTime,
            context.memoryBlocks
        )

        return {
            ...context,
            state: 'completed'
        }
    }

    // Execute one simulation step
    const stepEvents = simulationStep(
        context.jobStream,
        context.runningJobs,
        context.waitingQueue,
        context.completedJobs,
        context.memoryBlocks,
        context.currentTime,
        context.algorithm
    )

    // Update statistics for completed jobs
    for (const event of stepEvents) {
        if (event.type === 'completion' && event.jobId) {
            const job = context.completedJobs.find(j => j.id === event.jobId)
            if (job) {
                updateOnJobCompletion(context.statistics, job)
            }
        }
    }

    // Record time-series statistics
    recordQueueLength(context.statistics, context.waitingQueue.length)
    recordMemoryUtilization(context.statistics, context.memoryBlocks)

    // Advance time BEFORE calculating throughput
    const newTime = context.currentTime + 1

    // Calculate real-time statistics
    // Calculate throughput
    context.statistics.throughput = newTime > 0
        ? context.statistics.totalJobsCompleted / newTime
        : 0

    // Calculate average wait time
    context.statistics.averageWaitTime = context.statistics.totalJobsCompleted > 0
        ? context.statistics.totalWaitTime / context.statistics.totalJobsCompleted
        : 0

    // Calculate average queue length
    context.statistics.averageQueueLength = context.statistics.queueLengthSamples > 0
        ? context.statistics.queueLengthSum / context.statistics.queueLengthSamples
        : 0

    // Calculate average internal fragmentation
    context.statistics.averageInternalFragmentation = context.statistics.totalJobsCompleted > 0
        ? context.statistics.totalInternalFragmentation / context.statistics.totalJobsCompleted
        : 0

    recordThroughput(context.statistics, newTime)

    // Add events to event log
    const newEvents = [...context.events, ...stepEvents]

    // Keep only last 100 events to prevent memory bloat
    const recentEvents = newEvents.slice(-100)

    // Check if simulation is now complete
    const newState = isSimulationComplete(
        context.jobStream,
        context.runningJobs,
        context.waitingQueue
    ) ? 'completed' : context.state

    // If completed, calculate final statistics
    if (newState === 'completed') {
        calculateFinalStatistics(
            context.statistics,
            newTime,
            context.memoryBlocks
        )
    }

    return {
        ...context,
        currentTime: newTime,
        events: recentEvents,
        state: newState
    }
}

/**
 * Run simulation to completion
 * Executes steps until no jobs remain
 * Useful for "Run All" functionality
 *
 * @param context
 * @param maxSteps - Safety limit to prevent infinite loops (default 10000)
 * @returns Final simulation context
 */
export function runSimulationToCompletion(
    context: SimulationContext,
    maxSteps: number = 15
): SimulationContext {
    let currentContext = { ...context }
    let steps = 0

    while (!isSimulationComplete(
        currentContext.jobStream,
        currentContext.runningJobs,
        currentContext.waitingQueue
    ) && steps < maxSteps) {
        currentContext = stepSimulation(currentContext)
        steps++
    }

    // Final statistics calculation
    if (steps < maxSteps) {
        calculateFinalStatistics(
            currentContext.statistics,
            currentContext.currentTime,
            currentContext.memoryBlocks
        )
        currentContext.state = 'completed'
    } else {
        console.warn('Simulation exceeded maximum steps')
    }

    return currentContext
}

/**
 * Get simulation progress percentage
 * Based on completed jobs / total jobs
 */
export function getSimulationProgress(context: SimulationContext): number {
    const totalJobs = context.completedJobs.length +
        context.runningJobs.length +
        context.waitingQueue.length +
        context.jobStream.length

    if (totalJobs === 0) return 100

    return (context.completedJobs.length / totalJobs) * 100
}

/**
 * Get simulation status summary
 */
export function getSimulationStatus(context: SimulationContext): {
    time: number
    completed: number
    running: number
    waiting: number
    remaining: number
    progress: number
    state: SimulationState
} {
    return {
        time: context.currentTime,
        completed: context.completedJobs.length,
        running: context.runningJobs.length,
        waiting: context.waitingQueue.length,
        remaining: context.jobStream.length,
        progress: getSimulationProgress(context),
        state: context.state
    }
}

/**
 * Create a snapshot of current simulation state
 * Useful for saving/exporting simulation data
 */
export function createSnapshot(context: SimulationContext) {
    return {
        algorithm: context.algorithm,
        currentTime: context.currentTime,
        state: context.state,
        statistics: { ...context.statistics },
        status: getSimulationStatus(context),
        memoryBlocks: cloneMemoryBlocks(context.memoryBlocks),
        completedJobs: cloneJobs(context.completedJobs)
    }
}
