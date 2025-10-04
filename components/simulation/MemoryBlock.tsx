'use client'

import { MemoryBlock as MemoryBlockType, Job } from "@/types/intex"
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'

interface MemoryBlockProps {
    block: MemoryBlockType
    job?: Job
    showDetails?: boolean
}

export function MemoryBlock({ block, job, showDetails = true }: MemoryBlockProps) {
    // Calculate fill percentage for visualization
    const fillPercentage = block.isOccupied && job
        ? ((job.sizeRequired / block.size) * 100)
        : 0

    // Calculate waste percentage
    const wastePercentage = block.isOccupied && job
        ? ((job.internalFragmentation / block.size) * 100)
        : 0

    return (
        <Card className={cn(
            "p-4 transition-all duration-300",
            block.isOccupied ? "border-blue-500 bg-blue-50" : "border-gray-300 bg-white"
        )}>
            {/* Header */}
            <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
          <span className="font-mono font-semibold text-sm">
            Block {block.id}
          </span>
                    <Badge variant={block.isOccupied ? "default" : "outline"}>
                        {block.isOccupied ? 'Occupied' : 'Free'}
                    </Badge>
                </div>
                <span className="text-xs text-gray-600">
          {block.size.toLocaleString()} bytes
        </span>
            </div>

            {/* Visual Bar */}
            <div className="h-8 bg-gray-200 rounded-lg overflow-hidden mb-3 relative">
                {/* Used space */}
                {block.isOccupied && (
                    <div
                        className="h-full bg-blue-500 transition-all duration-500 absolute left-0"
                        style={{ width: `${fillPercentage}%` }}
                    />
                )}

                {/* Wasted space */}
                {block.isOccupied && wastePercentage > 0 && (
                    <div
                        className="h-full bg-red-300 transition-all duration-500 absolute"
                        style={{
                            left: `${fillPercentage}%`,
                            width: `${wastePercentage}%`
                        }}
                    />
                )}
            </div>

            {/* Details */}
            {showDetails && (
                <div className="space-y-1 text-xs">
                    {block.isOccupied && job ? (
                        <>
                            <div className="flex justify-between">
                                <span className="text-gray-600">Job ID:</span>
                                <span className="font-semibold">#{job.id}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-gray-600">Used:</span>
                                <span className="font-mono text-blue-600">
                  {job.sizeRequired.toLocaleString()} bytes
                </span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-gray-600">Waste:</span>
                                <span className="font-mono text-red-500">
                  {job.internalFragmentation.toLocaleString()} bytes
                </span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-gray-600">Time Left:</span>
                                <span className="font-mono">
                  {job.timeRemaining}/{job.duration}
                </span>
                            </div>
                        </>
                    ) : (
                        <div className="text-center text-gray-400 py-2">
                            Available
                        </div>
                    )}

                    <div className="flex justify-between pt-1 border-t border-gray-200">
                        <span className="text-gray-600">Times Used:</span>
                        <span className="font-mono">{block.timesUsed}</span>
                    </div>
                </div>
            )}
        </Card>
    )
}