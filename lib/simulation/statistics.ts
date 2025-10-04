import { Statistics, Job, MemoryBlock } from "@/types/intex"

// ============================================
// STATISTICS TRACKING AND CALCULATION
// ============================================

/**
 * Create initial empty statistics object
 */
export function createInitialStatistics(): Statistics {
    return {
        // Throughput
        totalJobsCompleted: 0,
        totalSimulationTime: 0,
        throughput: 0,

        // Wait times
        totalWaitTime: 0,
        averageWaitTime: 0,
        maxWaitTime: 0,

        // Queue statistics
        queueLengthSum: 0,
        queueLengthSamples: 0,
        averageQueueLength: 0,
        maxQueueLength: 0,

        // Memory utilization
        totalInternalFragmentation: 0,
        averageInternalFragmentation: 0,

        // Partition usage
        partitionNeverUsed: 0,
        partitionUsageCount: [],

        // Time series data
        queueLengthsOverTime: [],
        memoryUtilizationOverTime: [],
        throughputOverTime: [],
    }
}

/**
 * Update statistics when a job completes
 */
export function updateOnJobCompletion(
    stats: Statistics,
    job: Job
): void {
    stats.totalJobsCompleted += 1
    stats.totalWaitTime += job.waitTime
    stats.totalInternalFragmentation += job.internalFragmentation

    if (job.waitTime > stats.maxWaitTime) {
        stats.maxWaitTime = job.waitTime
    }
}

/**
 * Record queue length at a specific time step
 */
export function recordQueueLength(
    stats: Statistics,
    queueLength: number
): void {
    stats.queueLengthSum += queueLength
    stats.queueLengthSamples += 1
    stats.queueLengthsOverTime.push(queueLength)

    if (queueLength > stats.maxQueueLength) {
        stats.maxQueueLength = queueLength
    }
}

/**
 * Record memory utilization at a specific time step
 */
export function recordMemoryUtilization(
    stats: Statistics,
    memoryBlocks: MemoryBlock[]
): void {
    const occupiedCount = memoryBlocks.filter(b => b.isOccupied).length
    const utilization = (occupiedCount / memoryBlocks.length) * 100
    stats.memoryUtilizationOverTime.push(utilization)
}

/**
 * Record throughput at a specific time step
 */
export function recordThroughput(
    stats: Statistics,
    currentTime: number
): void {
    const throughput = currentTime > 0
        ? stats.totalJobsCompleted / currentTime
        : 0
    stats.throughputOverTime.push(throughput)
}

/**
 * Calculate final statistics (called when simulation completes)
 */
export function calculateFinalStatistics(
    stats: Statistics,
    currentTime: number,
    memoryBlocks: MemoryBlock[]
): void {
    // Update total simulation time
    stats.totalSimulationTime = currentTime

    // Calculate throughput
    stats.throughput = currentTime > 0
        ? stats.totalJobsCompleted / currentTime
        : 0

    // Calculate average wait time
    stats.averageWaitTime = stats.totalJobsCompleted > 0
        ? stats.totalWaitTime / stats.totalJobsCompleted
        : 0

    // Calculate average queue length
    stats.averageQueueLength = stats.queueLengthSamples > 0
        ? stats.queueLengthSum / stats.queueLengthSamples
        : 0

    // Calculate average internal fragmentation
    stats.averageInternalFragmentation = stats.totalJobsCompleted > 0
        ? stats.totalInternalFragmentation / stats.totalJobsCompleted
        : 0

    // Calculate partition usage statistics
    stats.partitionUsageCount = memoryBlocks.map(b => b.timesUsed)
    stats.partitionNeverUsed = memoryBlocks.filter(b => b.timesUsed === 0).length
}

/**
 * Get a summary of statistics in readable format
 */
export function getStatisticsSummary(stats: Statistics): string {
    return `
Statistics Summary:
─────────────────────────────────────
Throughput:
  • Jobs completed: ${stats.totalJobsCompleted}
  • Total time: ${stats.totalSimulationTime} units
  • Rate: ${stats.throughput.toFixed(4)} jobs/unit

Wait Times:
  • Total wait time: ${stats.totalWaitTime} units
  • Average wait: ${stats.averageWaitTime.toFixed(2)} units
  • Max wait: ${stats.maxWaitTime} units

Queue Statistics:
  • Average queue length: ${stats.averageQueueLength.toFixed(2)} jobs
  • Max queue length: ${stats.maxQueueLength} jobs

Memory Utilization:
  • Total fragmentation: ${stats.totalInternalFragmentation} bytes
  • Average per job: ${stats.averageInternalFragmentation.toFixed(2)} bytes
  • Partitions never used: ${stats.partitionNeverUsed}
  `.trim()
}

/**
 * Compare two statistics objects (for First-Fit vs Best-Fit comparison)
 */
export function compareStatistics(
    firstFitStats: Statistics,
    bestFitStats: Statistics
): {
    throughputDiff: number
    waitTimeDiff: number
    fragmentationDiff: number
    queueLengthDiff: number
    winner: 'first-fit' | 'best-fit' | 'tie'
} {
    const throughputDiff = bestFitStats.throughput - firstFitStats.throughput
    const waitTimeDiff = firstFitStats.averageWaitTime - bestFitStats.averageWaitTime
    const fragmentationDiff = firstFitStats.totalInternalFragmentation - bestFitStats.totalInternalFragmentation
    const queueLengthDiff = firstFitStats.averageQueueLength - bestFitStats.averageQueueLength

    // Determine winner based on multiple factors
    let score = 0
    if (throughputDiff > 0) score++ // Best-fit has better throughput
    if (waitTimeDiff > 0) score++   // Best-fit has lower wait time
    if (fragmentationDiff > 0) score++ // Best-fit has less fragmentation
    if (queueLengthDiff > 0) score++ // Best-fit has shorter queues

    const winner = score > 2 ? 'best-fit' : score < 2 ? 'first-fit' : 'tie'

    return {
        throughputDiff,
        waitTimeDiff,
        fragmentationDiff,
        queueLengthDiff,
        winner
    }
}

/**
 * Export statistics to CSV format
 */
export function exportStatisticsToCSV(stats: Statistics): string {
    const rows = [
        ['Metric', 'Value'],
        ['Total Jobs Completed', stats.totalJobsCompleted.toString()],
        ['Total Simulation Time', stats.totalSimulationTime.toString()],
        ['Throughput', stats.throughput.toFixed(4)],
        ['Total Wait Time', stats.totalWaitTime.toString()],
        ['Average Wait Time', stats.averageWaitTime.toFixed(2)],
        ['Max Wait Time', stats.maxWaitTime.toString()],
        ['Average Queue Length', stats.averageQueueLength.toFixed(2)],
        ['Max Queue Length', stats.maxQueueLength.toString()],
        ['Total Internal Fragmentation', stats.totalInternalFragmentation.toString()],
        ['Average Internal Fragmentation', stats.averageInternalFragmentation.toFixed(2)],
        ['Partitions Never Used', stats.partitionNeverUsed.toString()],
    ]

    return rows.map(row => row.join(',')).join('\n')
}