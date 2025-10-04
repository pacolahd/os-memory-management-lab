'use client'

import { Job } from "@/types/intex"
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Clock, HardDrive, Hourglass } from 'lucide-react'
import { cn } from '@/lib/utils'

interface JobCardProps {
    job: Job
    variant?: 'waiting' | 'running' | 'completed'
    compact?: boolean
}

export function JobCard({ job, variant = 'waiting', compact = false }: JobCardProps) {
    const getVariantStyles = () => {
        switch (variant) {
            case 'running':
                return 'border-blue-500 bg-blue-50'
            case 'completed':
                return 'border-green-500 bg-green-50'
            case 'waiting':
                return 'border-yellow-500 bg-yellow-50'
            default:
                return 'border-gray-300'
        }
    }

    const getStatusBadge = () => {
        switch (variant) {
            case 'running':
                return <Badge className="bg-blue-500">Running</Badge>
            case 'completed':
                return <Badge className="bg-green-500">Completed</Badge>
            case 'waiting':
                return <Badge variant="outline" className="border-yellow-500 text-yellow-700">Waiting</Badge>
            default:
                return null
        }
    }

    if (compact) {
        return (
            <div className={cn(
                "flex items-center justify-between p-2 rounded border",
                getVariantStyles()
            )}>
                <div className="flex items-center gap-2">
                    <span className="font-mono font-semibold text-sm">Job #{job.id}</span>
                    {getStatusBadge()}
                </div>
                <div className="flex items-center gap-3 text-xs">
          <span className="flex items-center gap-1">
            <HardDrive className="w-3 h-3" />
              {job.sizeRequired.toLocaleString()}
          </span>
                    {variant === 'waiting' && (
                        <span className="flex items-center gap-1 text-yellow-700">
              <Hourglass className="w-3 h-3" />
                            {job.waitTime}
            </span>
                    )}
                    {variant === 'running' && (
                        <span className="flex items-center gap-1 text-blue-700">
              <Clock className="w-3 h-3" />
                            {job.timeRemaining}/{job.duration}
            </span>
                    )}
                </div>
            </div>
        )
    }

    return (
        <Card className={cn("p-4", getVariantStyles())}>
            {/* Header */}
            <div className="flex items-center justify-between mb-3">
                <span className="font-mono font-semibold">Job #{job.id}</span>
                {getStatusBadge()}
            </div>

            {/* Details Grid */}
            <div className="space-y-2 text-sm">
                <div className="flex items-center justify-between">
          <span className="text-gray-600 flex items-center gap-1">
            <HardDrive className="w-4 h-4" />
            Size Required:
          </span>
                    <span className="font-mono font-semibold">
            {job.sizeRequired.toLocaleString()} bytes
          </span>
                </div>

                <div className="flex items-center justify-between">
          <span className="text-gray-600 flex items-center gap-1">
            <Clock className="w-4 h-4" />
            Duration:
          </span>
                    <span className="font-mono">
            {job.duration} {job.duration === 1 ? 'unit' : 'units'}
          </span>
                </div>

                {variant === 'waiting' && (
                    <div className="flex items-center justify-between">
            <span className="text-gray-600 flex items-center gap-1">
              <Hourglass className="w-4 h-4" />
              Wait Time:
            </span>
                        <span className="font-mono text-yellow-700 font-semibold">
              {job.waitTime} {job.waitTime === 1 ? 'unit' : 'units'}
            </span>
                    </div>
                )}

                {variant === 'running' && (
                    <>
                        <div className="flex items-center justify-between">
                            <span className="text-gray-600">Time Remaining:</span>
                            <span className="font-mono text-blue-700 font-semibold">
                {job.timeRemaining}/{job.duration}
              </span>
                        </div>

                        {job.allocatedBlock && (
                            <div className="flex items-center justify-between">
                                <span className="text-gray-600">In Block:</span>
                                <span className="font-mono font-semibold">
                  #{job.allocatedBlock}
                </span>
                            </div>
                        )}

                        {job.waitTime > 0 && (
                            <div className="flex items-center justify-between">
                                <span className="text-gray-600">Waited:</span>
                                <span className="font-mono text-gray-500">
                  {job.waitTime} {job.waitTime === 1 ? 'unit' : 'units'}
                </span>
                            </div>
                        )}
                    </>
                )}

                {variant === 'completed' && (
                    <>
                        <div className="flex items-center justify-between">
                            <span className="text-gray-600">Completed At:</span>
                            <span className="font-mono">T={job.finishTime}</span>
                        </div>

                        <div className="flex items-center justify-between">
                            <span className="text-gray-600">Wait Time:</span>
                            <span className="font-mono">
                {job.waitTime} {job.waitTime === 1 ? 'unit' : 'units'}
              </span>
                        </div>

                        {job.allocatedBlock && (
                            <div className="flex items-center justify-between">
                                <span className="text-gray-600">Used Block:</span>
                                <span className="font-mono">#{job.allocatedBlock}</span>
                            </div>
                        )}

                        <div className="flex items-center justify-between">
                            <span className="text-gray-600">Fragmentation:</span>
                            <span className="font-mono text-red-500">
                {job.internalFragmentation.toLocaleString()} bytes
              </span>
                        </div>
                    </>
                )}
            </div>
        </Card>
    )
}