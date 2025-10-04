'use client'

import { Job } from "@/types/intex"
import { JobCard } from './JobCard'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { ListOrdered, AlertCircle } from 'lucide-react'

interface JobQueueProps {
    jobs: Job[]
    title?: string
    emptyMessage?: string
    maxDisplay?: number
    compact?: boolean
}

export function JobQueue({
                             jobs,
                             title = "Waiting Queue",
                             emptyMessage = "No jobs waiting",
                             maxDisplay,
                             compact = false
                         }: JobQueueProps) {
    const displayJobs = maxDisplay ? jobs.slice(0, maxDisplay) : jobs
    const hasMore = maxDisplay && jobs.length > maxDisplay

    return (
        <Card className="p-4">
            {/* Header */}
            <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                    <ListOrdered className="w-5 h-5" />
                    <h3 className="text-lg font-semibold">{title}</h3>
                </div>
                <Badge variant={jobs.length > 0 ? "default" : "outline"}>
                    {jobs.length} {jobs.length === 1 ? 'job' : 'jobs'}
                </Badge>
            </div>

            {/* Queue Info */}
            {jobs.length > 0 && (
                <div className="mb-4 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                    <div className="flex items-start gap-2">
                        <AlertCircle className="w-4 h-4 text-yellow-700 mt-0.5 flex-shrink-0" />
                        <div className="text-sm text-yellow-800">
                            <p className="font-semibold mb-1">FIFO Order (First In, First Out)</p>
                            <p className="text-xs">
                                Jobs are served in the order they arrived. Job #{jobs[0].id} is first in line.
                            </p>
                        </div>
                    </div>
                </div>
            )}

            {/* Jobs List */}
            {jobs.length === 0 ? (
                <div className="text-center py-8 text-gray-400">
                    <p>{emptyMessage}</p>
                </div>
            ) : (
                <div className="space-y-2">
                    {displayJobs.map((job, index) => (
                        <div key={job.id} className="relative">
                            {/* Position indicator */}
                            <div className="absolute -left-2 top-1/2 -translate-y-1/2 w-6 h-6 bg-yellow-500 text-white rounded-full flex items-center justify-center text-xs font-bold z-10">
                                {index + 1}
                            </div>

                            <div className="ml-6">
                                <JobCard
                                    job={job}
                                    variant="waiting"
                                    compact={compact}
                                />
                            </div>
                        </div>
                    ))}

                    {hasMore && (
                        <div className="text-center py-2 text-sm text-gray-500">
                            ... and {jobs.length - maxDisplay!} more jobs
                        </div>
                    )}
                </div>
            )}

            {/* Statistics */}
            {jobs.length > 0 && (
                <div className="mt-4 pt-4 border-t border-gray-200">
                    <div className="grid grid-cols-3 gap-4 text-center text-sm">
                        <div>
                            <p className="text-gray-600 text-xs">Avg Wait Time</p>
                            <p className="font-semibold">
                                {(jobs.reduce((sum, j) => sum + j.waitTime, 0) / jobs.length).toFixed(1)}
                            </p>
                        </div>
                        <div>
                            <p className="text-gray-600 text-xs">Max Wait Time</p>
                            <p className="font-semibold text-red-600">
                                {Math.max(...jobs.map(j => j.waitTime))}
                            </p>
                        </div>
                        <div>
                            <p className="text-gray-600 text-xs">Total Size</p>
                            <p className="font-semibold">
                                {jobs.reduce((sum, j) => sum + j.sizeRequired, 0).toLocaleString()}
                            </p>
                        </div>
                    </div>
                </div>
            )}
        </Card>
    )
}