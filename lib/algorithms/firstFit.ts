import { Job, MemoryBlock, AllocationResult } from "@/types/intex"

// ============================================
// FIRST-FIT ALLOCATION ALGORITHM
// ============================================

/**
 * First-Fit Memory Allocation Algorithm
 *
 * Searches memory blocks IN ORDER (as they appear in the array)
 * Allocates to the FIRST block that is large enough
 *
 * Algorithm:
 * 1. Iterate through blocks in order (index.ts 0 → 1 → 2 → ...)
 * 2. For each block:
 *    - Check if block is FREE
 *    - Check if block is LARGE ENOUGH
 * 3. If both conditions met → ALLOCATE immediately and STOP
 * 4. If no suitable block found → FAIL
 *
 * @param job - Job to allocate
 * @param memoryBlocks - Array of memory blocks (in address order)
 * @param currentTime - Current simulation time
 * @returns AllocationResult with success status and details
 */
export function firstFitAllocate(
    job: Job,
    memoryBlocks: MemoryBlock[],
    currentTime: number
): AllocationResult {
    // Search blocks in ORDER (First-Fit characteristic)
    for (let i = 0; i < memoryBlocks.length; i++) {
        const block = memoryBlocks[i]

        // Check if block is FREE and LARGE ENOUGH
        if (!block.isOccupied && block.size >= job.sizeRequired) {
            // FOUND FIRST SUITABLE BLOCK!

            // Calculate internal fragmentation (wasted space)
            const internalFragmentation = block.size - job.sizeRequired

            // Occupy the block
            block.isOccupied = true
            block.currentJobId = job.id
            block.timesUsed += 1

            // Update job information
            job.allocatedBlock = block.id
            job.startTime = currentTime
            job.timeRemaining = job.duration
            job.internalFragmentation = internalFragmentation

            // Return success
            return {
                success: true,
                blockId: block.id,
                internalFragmentation,
                message: `Job ${job.id} allocated to Block ${block.id} (Size: ${block.size}, Required: ${job.sizeRequired}, Waste: ${internalFragmentation} bytes)`
            }
        }
    }

    // No suitable block found
    return {
        success: false,
        message: `Job ${job.id} cannot be allocated (Required: ${job.sizeRequired} bytes) - No suitable block available`
    }
}

/**
 * Check if a job CAN be allocated (without actually allocating)
 * Useful for preview/planning purposes
 *
 * @param job - Job to check
 * @param memoryBlocks - Array of memory blocks
 * @returns true if allocation is possible, false otherwise
 */
export function canFirstFitAllocate(
    job: Job,
    memoryBlocks: MemoryBlock[]
): boolean {
    for (const block of memoryBlocks) {
        if (!block.isOccupied && block.size >= job.sizeRequired) {
            return true
        }
    }
    return false
}

/**
 * Find which block would be allocated (without allocating)
 * Returns the block ID that First-Fit would choose
 *
 * @param job - Job to check
 * @param memoryBlocks - Array of memory blocks
 * @returns Block ID or undefined if no suitable block
 */
export function findFirstFitBlock(
    job: Job,
    memoryBlocks: MemoryBlock[]
): number | undefined {
    for (const block of memoryBlocks) {
        if (!block.isOccupied && block.size >= job.sizeRequired) {
            return block.id
        }
    }
    return undefined
}

/**
 * Get detailed information about why allocation failed
 * Helpful for debugging and user feedback
 *
 * @param job - Job that failed to allocate
 * @param memoryBlocks - Array of memory blocks
 * @returns Detailed failure reason
 */
export function getFirstFitFailureReason(
    job: Job,
    memoryBlocks: MemoryBlock[]
): string {
    const freeBlocks = memoryBlocks.filter(b => !b.isOccupied)

    if (freeBlocks.length === 0) {
        return `No free blocks available (all ${memoryBlocks.length} blocks are occupied)`
    }

    const largestFreeBlock = Math.max(...freeBlocks.map(b => b.size))

    if (largestFreeBlock < job.sizeRequired) {
        return `Job requires ${job.sizeRequired} bytes, but largest free block is only ${largestFreeBlock} bytes`
    }

    return 'Unknown allocation failure'
}