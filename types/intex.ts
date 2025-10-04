// ============================================
// CORE DATA TYPES
// ============================================

/**
 * Represents a single job in the system
 */
export interface Job {
    id: number
    sizeRequired: number       // Memory size needed
    duration: number            // Total time to run
    timeRemaining: number       // Time left to complete
    arrivalTime: number         // When job entered system
    startTime?: number          // When job got allocated (undefined if waiting)
    finishTime?: number         // When job completed (undefined if not done)
    waitTime: number            // Time spent in waiting queue
    allocatedBlock?: number     // Which memory block it's in (undefined if waiting)
    internalFragmentation: number // Wasted space in allocated block
}

/**
 * Represents a memory partition/block
 */
export interface MemoryBlock {
    id: number
    size: number                // Block capacity
    isOccupied: boolean         // Is block currently in use?
    currentJobId?: number       // Job occupying this block (undefined if free)
    timesUsed: number           // How many times this block has been used
}

// ============================================
// SIMULATION STATE TYPES
// ============================================

/**
 * Current state of the simulation
 */
export type SimulationState = 'idle' | 'running' | 'paused' | 'completed'

/**
 * Memory allocation algorithm type
 */
export type Algorithm = 'first-fit' | 'best-fit'

/**
 * Speed of simulation
 */
export type SimulationSpeed = 'slow' | 'medium' | 'fast'

// ============================================
// STATISTICS TYPES
// ============================================

/**
 * Statistics tracked during simulation
 */
export interface Statistics {
    // Throughput
    totalJobsCompleted: number
    totalSimulationTime: number
    throughput: number

    // Wait times
    totalWaitTime: number
    averageWaitTime: number
    maxWaitTime: number

    // Queue statistics
    queueLengthSum: number
    queueLengthSamples: number
    averageQueueLength: number
    maxQueueLength: number

    // Memory utilization
    totalInternalFragmentation: number
    averageInternalFragmentation: number

    // Partition usage
    partitionNeverUsed: number
    partitionUsageCount: number[]

    // Time series data for charts
    queueLengthsOverTime: number[]
    memoryUtilizationOverTime: number[]
    throughputOverTime: number[]
}

/**
 * Event logged during simulation
 */
export interface SimulationEvent {
    time: number
    type: 'allocation' | 'completion' | 'waiting' | 'system'
    message: string
    jobId?: number
    blockId?: number
}

// ============================================
// SIMULATION CONTEXT TYPES
// ============================================

/**
 * Complete simulation state
 */
export interface SimulationContext {
    // Core data
    memoryBlocks: MemoryBlock[]
    jobStream: Job[]
    runningJobs: Job[]
    waitingQueue: Job[]
    completedJobs: Job[]

    // State
    currentTime: number
    state: SimulationState
    algorithm: Algorithm
    speed: SimulationSpeed

    // Statistics
    statistics: Statistics
    events: SimulationEvent[]
}

// ============================================
// COMPONENT PROP TYPES
// ============================================

/**
 * Props for memory block component
 */
export interface MemoryBlockProps {
    block: MemoryBlock
    job?: Job
    animate?: boolean
}

/**
 * Props for job card component
 */
export interface JobCardProps {
    job: Job
    showDetails?: boolean
}

/**
 * Props for control panel
 */
export interface ControlPanelProps {
    state: SimulationState
    algorithm: Algorithm
    speed: SimulationSpeed
    onStart: () => void
    onPause: () => void
    onStep: () => void
    onReset: () => void
    onAlgorithmChange: (algorithm: Algorithm) => void
    onSpeedChange: (speed: SimulationSpeed) => void
}

/**
 * Props for statistics dashboard
 */
export interface StatsDashboardProps {
    statistics: Statistics
    currentTime: number
    jobsCompleted: number
    jobsWaiting: number
    jobsRunning: number
}

// ============================================
// UTILITY TYPES
// ============================================

/**
 * Result of an allocation attempt
 */
export interface AllocationResult {
    success: boolean
    blockId?: number
    internalFragmentation?: number
    message: string
}

/**
 * Comparison data for First-Fit vs Best-Fit
 */
export interface ComparisonData {
    firstFit: Statistics
    bestFit: Statistics
}