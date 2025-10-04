'use client'

import { Statistics } from "@/types/intex"
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import {
    TrendingUp,
    Clock,
    ListOrdered,
    HardDrive,
    BarChart3
} from 'lucide-react'

interface StatsDashboardProps {
    statistics: Statistics
    currentTime: number
    jobsCompleted: number
    jobsWaiting: number
    jobsRunning: number
}

export function StatsDashboard({
                                   statistics,
                                   currentTime,
                                   jobsCompleted,
                                   jobsWaiting,
                                   jobsRunning
                               }: StatsDashboardProps) {

    return (
        <div className="space-y-4">
            {/* Main Stats Grid */}
            <Card className="p-6">
                <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                    <BarChart3 className="w-5 h-5" />
                    Performance Metrics
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Throughput */}
                    <div>
                        <div className="flex items-center gap-2 mb-2">
                            <TrendingUp className="w-4 h-4 text-blue-600" />
                            <span className="text-sm font-semibold text-gray-700">Throughput</span>
                        </div>
                        <div className="space-y-1">
                            <div className="flex justify-between text-sm">
                                <span className="text-gray-600">Rate:</span>
                                <span className="font-mono font-semibold">
                  {statistics.throughput.toFixed(4)} jobs/unit
                </span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <span className="text-gray-600">Completed:</span>
                                <span className="font-mono">{statistics.totalJobsCompleted} / 25</span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <span className="text-gray-600">Time Elapsed:</span>
                                <span className="font-mono">{currentTime} units</span>
                            </div>
                        </div>
                    </div>

                    {/* Wait Times */}
                    <div>
                        <div className="flex items-center gap-2 mb-2">
                            <Clock className="w-4 h-4 text-yellow-600" />
                            <span className="text-sm font-semibold text-gray-700">Wait Times</span>
                        </div>
                        <div className="space-y-1">
                            <div className="flex justify-between text-sm">
                                <span className="text-gray-600">Average:</span>
                                <span className="font-mono font-semibold">
                  {statistics.averageWaitTime.toFixed(2)} units
                </span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <span className="text-gray-600">Maximum:</span>
                                <span className="font-mono text-red-600">
                  {statistics.maxWaitTime} units
                </span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <span className="text-gray-600">Total:</span>
                                <span className="font-mono">{statistics.totalWaitTime} units</span>
                            </div>
                        </div>
                    </div>

                    {/* Queue Length */}
                    <div>
                        <div className="flex items-center gap-2 mb-2">
                            <ListOrdered className="w-4 h-4 text-green-600" />
                            <span className="text-sm font-semibold text-gray-700">Queue Statistics</span>
                        </div>
                        <div className="space-y-1">
                            <div className="flex justify-between text-sm">
                                <span className="text-gray-600">Current Length:</span>
                                <span className="font-mono font-semibold">
                  {jobsWaiting} jobs
                </span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <span className="text-gray-600">Average Length:</span>
                                <span className="font-mono">
                  {statistics.averageQueueLength.toFixed(2)} jobs
                </span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <span className="text-gray-600">Maximum Length:</span>
                                <span className="font-mono text-red-600">
                  {statistics.maxQueueLength} jobs
                </span>
                            </div>
                        </div>
                    </div>

                    {/* Internal Fragmentation */}
                    <div>
                        <div className="flex items-center gap-2 mb-2">
                            <HardDrive className="w-4 h-4 text-purple-600" />
                            <span className="text-sm font-semibold text-gray-700">Memory Fragmentation</span>
                        </div>
                        <div className="space-y-1">
                            <div className="flex justify-between text-sm">
                                <span className="text-gray-600">Total Waste:</span>
                                <span className="font-mono font-semibold text-red-600">
                  {statistics.totalInternalFragmentation.toLocaleString()} bytes
                </span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <span className="text-gray-600">Average per Job:</span>
                                <span className="font-mono">
                  {statistics.averageInternalFragmentation.toFixed(0)} bytes
                </span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <span className="text-gray-600">Unused Partitions:</span>
                                <span className="font-mono">
                  {statistics.partitionNeverUsed} / 10
                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </Card>

            {/* Current Status */}
            <Card className="p-6">
                <h3 className="text-lg font-semibold mb-4">Current Status</h3>
                <div className="grid grid-cols-3 gap-4">
                    <div className="text-center">
                        <div className="text-3xl font-bold text-green-600 mb-1">
                            {jobsCompleted}
                        </div>
                        <div className="text-sm text-gray-600">Completed</div>
                        <Badge variant="outline" className="mt-2 bg-green-50 text-green-700 border-green-300">
                            Done
                        </Badge>
                    </div>

                    <div className="text-center">
                        <div className="text-3xl font-bold text-blue-600 mb-1">
                            {jobsRunning}
                        </div>
                        <div className="text-sm text-gray-600">Running</div>
                        <Badge variant="outline" className="mt-2 bg-blue-50 text-blue-700 border-blue-300">
                            Active
                        </Badge>
                    </div>

                    <div className="text-center">
                        <div className="text-3xl font-bold text-yellow-600 mb-1">
                            {jobsWaiting}
                        </div>
                        <div className="text-sm text-gray-600">Waiting</div>
                        <Badge variant="outline" className="mt-2 bg-yellow-50 text-yellow-700 border-yellow-300">
                            Queued
                        </Badge>
                    </div>
                </div>
            </Card>

            {/* Partition Usage */}
            {statistics.partitionUsageCount.length > 0 && (
                <Card className="p-6">
                    <h3 className="text-lg font-semibold mb-4">Partition Usage</h3>
                    <div className="space-y-2">
                        {statistics.partitionUsageCount.map((count, index) => {
                            const percentage = currentTime > 0 ? (count / currentTime * 100) : 0
                            return (
                                <div key={index} className="flex items-center gap-3">
                                    <span className="text-sm font-mono w-20">Block {index + 1}:</span>
                                    <div className="flex-1 bg-gray-200 rounded-full h-4 overflow-hidden">
                                        <div
                                            className="bg-blue-500 h-full transition-all duration-500"
                                            style={{ width: `${Math.min(percentage, 100)}%` }}
                                        />
                                    </div>
                                    <span className="text-sm font-mono w-16 text-right">
                    {count}x
                  </span>
                                    <span className="text-xs text-gray-500 w-16 text-right">
                    {percentage.toFixed(0)}%
                  </span>
                                </div>
                            )
                        })}
                    </div>
                </Card>
            )}
        </div>
    )
}