'use client'

import { Job } from "@/types/intex"
import { JobCard } from './JobCard'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Play, Cpu } from 'lucide-react'

interface RunningJobsProps {
    jobs: Job[]
    maxDisplay?: number
    compact?: boolean
}

export function RunningJobs({ jobs, maxDisplay, compact = false }: RunningJobsProps) {
    const displayJobs = maxDisplay ? jobs.slice(0, maxDisplay) : jobs
    const hasMore = maxDisplay && jobs.length > maxDisplay

    return (
        <Card className="p-4">
            {/* Header */}
            <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                    <Play className="w-5 h-5 text-blue-600" />
                    <h3 className="text-lg font-semibold">Running Jobs</h3>
                </div>
                <Badge variant={jobs.length > 0 ? "default" : "outline"} className="bg-blue-600">
                    {jobs.length} active
                </Badge>
            </div>

            {/* Jobs List */}
            {jobs.length === 0 ? (
                <div className="text-center py-8 text-gray-400">
                    <Cpu className="w-12 h-12 mx-auto mb-2 opacity-50" />
                    <p>No jobs currently running</p>
                </div>
            ) : (
                <div className="space-y-3">
                    {displayJobs.map((job) => {
                        const progress = ((job.duration - job.timeRemaining) / job.duration) * 100

                        return (
                            <div key={job.id} className="space-y-2">
                                <JobCard
                                    job={job}
                                    variant="running"
                                    compact={compact}
                                />

                                {/* Progress Bar */}
                                {!compact && (
                                    <div className="px-2">
                                        <div className="flex items-center justify-between text-xs mb-1">
                                            <span className="text-gray-600">Progress</span>
                                            <span className="font-mono font-semibold">
                        {progress.toFixed(0)}%
                      </span>
                                        </div>
                                        <Progress value={progress} className="h-2" />
                                    </div>
                                )}
                            </div>
                        )
                    })}

                    {hasMore && (
                        <div className="text-center py-2 text-sm text-gray-500">
                            ... and {jobs.length - maxDisplay!} more jobs
                        </div>
                    )}
                </div>
            )}

            {/* Summary Stats */}
            {jobs.length > 0 && (
                <div className="mt-4 pt-4 border-t border-gray-200">
                    <div className="grid grid-cols-2 gap-4 text-center text-sm">
                        <div>
                            <p className="text-gray-600 text-xs">Total Memory Used</p>
                            <p className="font-semibold text-blue-600">
                                {jobs.reduce((sum, j) => sum + j.sizeRequired, 0).toLocaleString()} bytes
                            </p>
                        </div>
                        <div>
                            <p className="text-gray-600 text-xs">Avg Progress</p>
                            <p className="font-semibold">
                                {(jobs.reduce((sum, j) =>
                                    sum + ((j.duration - j.timeRemaining) / j.duration * 100), 0
                                ) / jobs.length).toFixed(0)}%
                            </p>
                        </div>
                    </div>
                </div>
            )}
        </Card>
    )
}