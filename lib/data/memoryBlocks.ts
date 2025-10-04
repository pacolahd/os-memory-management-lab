import { MemoryBlock, Algorithm } from '@/types/intex'

// ============================================
// MEMORY BLOCK CONFIGURATIONS
// ============================================

/**
 * Initial memory blocks in ADDRESS ORDER (for First-Fit)
 * Total memory available: 50,000 bytes
 */
export const MEMORY_BLOCKS_FIRST_FIT: Omit<MemoryBlock, 'isOccupied' | 'currentJobId' | 'timesUsed'>[] = [
    { id: 1, size: 9500 },
    { id: 2, size: 7000 },
    { id: 3, size: 4500 },
    { id: 4, size: 8500 },
    { id: 5, size: 3000 },
    { id: 6, size: 9000 },
    { id: 7, size: 1000 },
    { id: 8, size: 5500 },
    { id: 9, size: 1500 },
    { id: 10, size: 500 },
]

/**
 * Memory blocks sorted by SIZE (for Best-Fit)
 * Same blocks, but arranged smallest to largest
 */
export const MEMORY_BLOCKS_BEST_FIT: Omit<MemoryBlock, 'isOccupied' | 'currentJobId' | 'timesUsed'>[] = [
    { id: 10, size: 500 },   // Smallest
    { id: 7, size: 1000 },
    { id: 9, size: 1500 },
    { id: 5, size: 3000 },
    { id: 3, size: 4500 },
    { id: 8, size: 5500 },
    { id: 2, size: 7000 },
    { id: 4, size: 8500 },
    { id: 6, size: 9000 },
    { id: 1, size: 9500 },   // Largest
]

/**
 * Total memory available across all blocks
 */
export const TOTAL_MEMORY = MEMORY_BLOCKS_FIRST_FIT.reduce((sum, block) => sum + block.size, 0)

/**
 * Get initial memory blocks based on algorithm
 * @param algorithm - 'first-fit' or 'best-fit'
 * @returns Array of initialized memory blocks
 */
export function getInitialMemoryBlocks(algorithm: Algorithm): MemoryBlock[] {
    const baseBlocks = algorithm === 'first-fit'
        ? MEMORY_BLOCKS_FIRST_FIT
        : MEMORY_BLOCKS_BEST_FIT

    return baseBlocks.map(block => ({
        ...block,
        isOccupied: false,
        currentJobId: undefined,
        timesUsed: 0,
    }))
}

/**
 * Get a deep copy of memory blocks (useful for resetting)
 * @param blocks - Current memory blocks
 * @returns Deep copy of blocks
 */
export function cloneMemoryBlocks(blocks: MemoryBlock[]): MemoryBlock[] {
    return blocks.map(block => ({ ...block }))
}

/**
 * Get memory block by ID
 * @param blocks - Array of memory blocks
 * @param id - Block ID to find
 * @returns Memory block or undefined
 */
export function getBlockById(blocks: MemoryBlock[], id: number): MemoryBlock | undefined {
    return blocks.find(block => block.id === id)
}

/**
 * Get all free (unoccupied) memory blocks
 * @param blocks - Array of memory blocks
 * @returns Array of free blocks
 */
export function getFreeBlocks(blocks: MemoryBlock[]): MemoryBlock[] {
    return blocks.filter(block => !block.isOccupied)
}

/**
 * Get all occupied memory blocks
 * @param blocks - Array of memory blocks
 * @returns Array of occupied blocks
 */
export function getOccupiedBlocks(blocks: MemoryBlock[]): MemoryBlock[] {
    return blocks.filter(block => block.isOccupied)
}

/**
 * Calculate total free memory
 * @param blocks - Array of memory blocks
 * @returns Total free memory in bytes
 */
export function getTotalFreeMemory(blocks: MemoryBlock[]): number {
    return getFreeBlocks(blocks).reduce((sum, block) => sum + block.size, 0)
}

/**
 * Calculate memory utilization percentage
 * @param blocks - Array of memory blocks
 * @returns Utilization percentage (0-100)
 */
export function getMemoryUtilization(blocks: MemoryBlock[]): number {
    const occupiedCount = getOccupiedBlocks(blocks).length
    return (occupiedCount / blocks.length) * 100
}