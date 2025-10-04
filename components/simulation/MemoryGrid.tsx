'use client'

import { MemoryBlock as MemoryBlockType, Job } from "@/types/intex"
import { MemoryBlock } from './MemoryBlock'
import { Card } from '@/components/ui/card'
import { getTotalFreeMemory, getMemoryUtilization } from '@/lib/data/memoryBlocks'

interface MemoryGridProps {
    memoryBlocks: MemoryBlockType[]
    runningJobs: Job[]
    showDetails?: boolean
}

export function MemoryGrid({ memoryBlocks, runningJobs, showDetails = true }: MemoryGridProps) {
    // Get job for each occupied block
    const getJobForBlock = (blockId: number): Job | undefined => {
        return runningJobs.find(job => job.allocatedBlock === blockId)
    }

    // Calculate statistics
    const totalFreeMemory = getTotalFreeMemory(memoryBlocks)
    const utilization = getMemoryUtilization(memoryBlocks)
    const occupiedCount = memoryBlocks.filter(b => b.isOccupied).length
    const totalMemory = memoryBlocks.reduce((sum, block) => sum + block.size, 0)

    return (
        <div className="space-y-4">
            {/* Header Stats */}
            <Card className="p-4">
                <h3 className="text-lg font-semibold mb-3">Memory Overview</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                    <div>
                        <p className="text-gray-600">Total Memory</p>
                        <p className="text-xl font-bold">
                            {totalMemory.toLocaleString()}
                        </p>
                        <p className="text-xs text-gray-500">bytes</p>
                    </div>
                    <div>
                        <p className="text-gray-600">Free Memory</p>
                        <p className="text-xl font-bold text-green-600">
                            {totalFreeMemory.toLocaleString()}
                        </p>
                        <p className="text-xs text-gray-500">bytes</p>
                    </div>
                    <div>
                        <p className="text-gray-600">Utilization</p>
                        <p className="text-xl font-bold text-blue-600">
                            {utilization.toFixed(1)}%
                        </p>
                        <p className="text-xs text-gray-500">
                            {occupiedCount} / {memoryBlocks.length} blocks
                        </p>
                    </div>
                    <div>
                        <p className="text-gray-600">Status</p>
                        <p className="text-xl font-bold">
                            {occupiedCount === memoryBlocks.length ? (
                                <span className="text-red-600">Full</span>
                            ) : occupiedCount === 0 ? (
                                <span className="text-gray-400">Empty</span>
                            ) : (
                                <span className="text-blue-600">Active</span>
                            )}
                        </p>
                    </div>
                </div>
            </Card>

            {/* Memory Blocks Grid */}
            <div>
                <h3 className="text-lg font-semibold mb-3">Memory Blocks</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
                    {memoryBlocks.map((block) => (
                        <MemoryBlock
                            key={block.id}
                            block={block}
                            job={getJobForBlock(block.id)}
                            showDetails={showDetails}
                        />
                    ))}
                </div>
            </div>

            {/* Legend */}
            <Card className="p-4">
                <h4 className="text-sm font-semibold mb-2">Legend</h4>
                <div className="flex flex-wrap gap-4 text-xs">
                    <div className="flex items-center gap-2">
                        <div className="w-4 h-4 bg-blue-500 rounded" />
                        <span>Used Space</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="w-4 h-4 bg-red-300 rounded" />
                        <span>Internal Fragmentation (Waste)</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="w-4 h-4 bg-gray-200 rounded" />
                        <span>Free Space</span>
                    </div>
                </div>
            </Card>
        </div>
    )
}