import { Job, MemoryBlock, AllocationResult } from "@/types/intex"

// ============================================
// BEST-FIT ALLOCATION ALGORITHM
// ============================================

/**
 * Best-Fit Memory Allocation Algorithm
 *
 * Searches ALL memory blocks
 * Allocates to the block with MINIMUM waste (smallest suitable block)
 *
 * Algorithm:
 * 1. Check ALL blocks (don't stop at first fit)
 * 2. Among all suitable blocks, find the one with LEAST waste
 * 3. Allocate to that block
 * 4. If no suitable block found → FAIL
 *
 * Note: Since our memory blocks are PRE-SORTED by size (smallest to largest),
 * this behaves like First-Fit on sorted data, which gives us Best-Fit behavior!
 *
 * @param job - Job to allocate
 * @param memoryBlocks - Array of memory blocks (sorted by size for Best-Fit)
 * @param currentTime - Current simulation time
 * @returns AllocationResult with success status and details
 */
export function bestFitAllocate(
    job: Job,
    memoryBlocks: MemoryBlock[],
    currentTime: number
): AllocationResult {
    let bestBlock: MemoryBlock | null = null
    let minWaste = Infinity

    // Search through ALL blocks to find the one with minimum waste
    for (const block of memoryBlocks) {
        // Check if block is FREE and LARGE ENOUGH
        if (!block.isOccupied && block.size >= job.sizeRequired) {
            const waste = block.size - job.sizeRequired

            // Is this block better (less waste) than current best?
            if (waste < minWaste) {
                minWaste = waste
                bestBlock = block

                // Perfect fit (zero waste) - can't do better than this!
                if (waste === 0) break
            }
        }
    }

    // Did we find a suitable block?
    if (bestBlock) {
        // Calculate internal fragmentation
        const internalFragmentation = bestBlock.size - job.sizeRequired

        // Occupy the block
        bestBlock.isOccupied = true
        bestBlock.currentJobId = job.id
        bestBlock.timesUsed += 1

        // Update job information
        job.allocatedBlock = bestBlock.id
        job.startTime = currentTime
        job.timeRemaining = job.duration
        job.internalFragmentation = internalFragmentation

        // Return success
        return {
            success: true,
            blockId: bestBlock.id,
            internalFragmentation,
            message: `Job ${job.id} allocated to Block ${bestBlock.id} (Best fit: Size: ${bestBlock.size}, Required: ${job.sizeRequired}, Waste: ${internalFragmentation} bytes)`
        }
    }

    // No suitable block found
    return {
        success: false,
        message: `Job ${job.id} cannot be allocated (Required: ${job.sizeRequired} bytes) - No suitable block available`
    }
}

/**
 * Check if a job CAN be allocated using Best-Fit (without actually allocating)
 *
 * @param job - Job to check
 * @param memoryBlocks - Array of memory blocks
 * @returns true if allocation is possible, false otherwise
 */
export function canBestFitAllocate(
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
 * Find which block would be allocated using Best-Fit (without allocating)
 * Returns the block that would provide the best fit
 *
 * @param job - Job to check
 * @param memoryBlocks - Array of memory blocks
 * @returns Object with blockId and waste, or undefined if no suitable block
 */
export function findBestFitBlock(
    job: Job,
    memoryBlocks: MemoryBlock[]
): { blockId: number; waste: number } | undefined {
    let bestBlockId: number | undefined
    let minWaste = Infinity

    for (const block of memoryBlocks) {
        if (!block.isOccupied && block.size >= job.sizeRequired) {
            const waste = block.size - job.sizeRequired
            if (waste < minWaste) {
                minWaste = waste
                bestBlockId = block.id
                if (waste === 0) break // Perfect fit
            }
        }
    }

    return bestBlockId !== undefined
        ? { blockId: bestBlockId, waste: minWaste }
        : undefined
}

/**
 * Get all blocks that could fit the job, sorted by waste (best to worst)
 * Useful for showing alternatives in UI
 *
 * @param job - Job to check
 * @param memoryBlocks - Array of memory blocks
 * @returns Array of suitable blocks with their waste, sorted by waste
 */
export function getAllFittingBlocks(
    job: Job,
    memoryBlocks: MemoryBlock[]
): Array<{ block: MemoryBlock; waste: number }> {
    const suitable = memoryBlocks
        .filter(block => !block.isOccupied && block.size >= job.sizeRequired)
        .map(block => ({
            block,
            waste: block.size - job.sizeRequired
        }))
        .sort((a, b) => a.waste - b.waste)

    return suitable
}

/**
 * Get detailed information about why Best-Fit allocation failed
 *
 * @param job - Job that failed to allocate
 * @param memoryBlocks - Array of memory blocks
 * @returns Detailed failure reason
 */
export function getBestFitFailureReason(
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

/**
 * Compare what First-Fit vs Best-Fit would do for a job
 * Useful for educational purposes to show the difference
 *
 * @param job - Job to analyze
 * @param memoryBlocks - Array of memory blocks
 * @returns Comparison object showing both algorithms' choices
 */
export function compareAlgorithms(
    job: Job,
    memoryBlocks: MemoryBlock[]
): {
    firstFit?: { blockId: number; waste: number }
    bestFit?: { blockId: number; waste: number }
    difference?: number
} {
    // Find First-Fit choice (first suitable block)
    let firstFitChoice: { blockId: number; waste: number } | undefined
    for (const block of memoryBlocks) {
        if (!block.isOccupied && block.size >= job.sizeRequired) {
            firstFitChoice = {
                blockId: block.id,
                waste: block.size - job.sizeRequired
            }
            break
        }
    }

    // Find Best-Fit choice (minimum waste block)
    const bestFitChoice = findBestFitBlock(job, memoryBlocks)

    const difference = firstFitChoice && bestFitChoice
        ? firstFitChoice.waste - bestFitChoice.waste
        : undefined

    return {
        firstFit: firstFitChoice,
        bestFit: bestFitChoice,
        difference // Positive = Best-Fit is better, Negative = First-Fit is better
    }
}