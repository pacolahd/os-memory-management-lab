import { Job, MemoryBlock, AllocationResult, Algorithm } from "@/types/intex"
import { firstFitAllocate, canFirstFitAllocate, findFirstFitBlock, getFirstFitFailureReason } from './firstFit'
import { bestFitAllocate, canBestFitAllocate, findBestFitBlock, getBestFitFailureReason } from './bestFit'

// ============================================
// UNIFIED ALGORITHM INTERFACE
// ============================================

/**
 * Allocate memory using the specified algorithm
 * This is the main function you'll call in the simulation
 *
 * @param job - Job to allocate
 * @param memoryBlocks - Array of memory blocks
 * @param currentTime - Current simulation time
 * @param algorithm - Which algorithm to use ('first-fit' or 'best-fit')
 * @returns AllocationResult
 */
export function allocateMemory(
    job: Job,
    memoryBlocks: MemoryBlock[],
    currentTime: number,
    algorithm: Algorithm
): AllocationResult {
    switch (algorithm) {
        case 'first-fit':
            return firstFitAllocate(job, memoryBlocks, currentTime)
        case 'best-fit':
            return bestFitAllocate(job, memoryBlocks, currentTime)
        default:
            throw new Error(`Unknown algorithm: ${algorithm}`)
    }
}

/**
 * Check if a job can be allocated (without actually allocating)
 *
 * @param job - Job to check
 * @param memoryBlocks - Array of memory blocks
 * @param algorithm - Which algorithm to use
 * @returns true if allocation is possible
 */
export function canAllocate(
    job: Job,
    memoryBlocks: MemoryBlock[],
    algorithm: Algorithm
): boolean {
    switch (algorithm) {
        case 'first-fit':
            return canFirstFitAllocate(job, memoryBlocks)
        case 'best-fit':
            return canBestFitAllocate(job, memoryBlocks)
        default:
            return false
    }
}

/**
 * Free a memory block (when job completes)
 *
 * @param block - Memory block to free
 */
export function freeMemoryBlock(block: MemoryBlock): void {
    block.isOccupied = false
    block.currentJobId = undefined
}

/**
 * Free memory block by job ID
 * Finds the block occupied by the job and frees it
 *
 * @param memoryBlocks - Array of memory blocks
 * @param jobId - ID of job that's completing
 * @returns The freed block, or undefined if not found
 */
export function freeMemoryBlockByJobId(
    memoryBlocks: MemoryBlock[],
    jobId: number
): MemoryBlock | undefined {
    const block = memoryBlocks.find(b => b.currentJobId === jobId)
    if (block) {
        freeMemoryBlock(block)
    }
    return block
}

/**
 * Get failure reason for allocation
 *
 * @param job - Job that failed to allocate
 * @param memoryBlocks - Array of memory blocks
 * @param algorithm - Which algorithm was used
 * @returns Detailed failure reason
 */
export function getFailureReason(
    job: Job,
    memoryBlocks: MemoryBlock[],
    algorithm: Algorithm
): string {
    switch (algorithm) {
        case 'first-fit':
            return getFirstFitFailureReason(job, memoryBlocks)
        case 'best-fit':
            return getBestFitFailureReason(job, memoryBlocks)
        default:
            return 'Unknown algorithm'
    }
}

// Re-export individual algorithms for direct use if needed
export { firstFitAllocate, canFirstFitAllocate, findFirstFitBlock } from './firstFit'
export { bestFitAllocate, canBestFitAllocate, findBestFitBlock, getAllFittingBlocks, compareAlgorithms } from './bestFit'