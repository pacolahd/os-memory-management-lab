'use client'

import { Card } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { Badge } from '@/components/ui/badge'
import { Clock, CheckCircle2, Play, Pause } from 'lucide-react'
import { SimulationState } from "@/types/intex"

interface StatusIndicatorProps {
    state: SimulationState
    currentTime: number
    progress: number
    completedJobs: number
    totalJobs: number
    runningJobs: number
    waitingJobs: number
}

export function StatusIndicator({
                                    state,
                                    currentTime,
                                    progress,
                                    completedJobs,
                                    totalJobs,
                                    runningJobs,
                                    waitingJobs
                                }: StatusIndicatorProps) {

    const getStateIcon = () => {
        switch (state) {
            case 'running':
                return <Play className="w-5 h-5 text-green-600" />
            case 'paused':
                return <Pause className="w-5 h-5 text-yellow-600" />
            case 'completed':
                return <CheckCircle2 className="w-5 h-5 text-blue-600" />
            default:
                return <Clock className="w-5 h-5 text-gray-600" />
        }
    }

    const getStateBadge = () => {
        switch (state) {
            case 'running':
                return <Badge className="bg-green-600">Running</Badge>
            case 'paused':
                return <Badge className="bg-yellow-600">Paused</Badge>
            case 'completed':
                return <Badge className="bg-blue-600">Completed</Badge>
            default:
                return <Badge variant="outline">Idle</Badge>
        }
    }

    return (
        <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                    {getStateIcon()}
                    <h3 className="text-lg font-semibold">Simulation Status</h3>
                </div>
                {getStateBadge()}
            </div>

            {/* Progress Bar */}
            <div className="mb-6">
                <div className="flex items-center justify-between text-sm mb-2">
                    <span className="text-gray-600">Overall Progress</span>
                    <span className="font-mono font-semibold">
            {completedJobs} / {totalJobs} jobs ({progress.toFixed(0)}%)
          </span>
                </div>
                <Progress value={progress} className="h-3" />
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                <div className="p-3 bg-gray-50 rounded-lg">
                    <div className="text-2xl font-bold text-gray-900 mb-1">
                        {currentTime}
                    </div>
                    <div className="text-xs text-gray-600">Time Units</div>
                </div>

                <div className="p-3 bg-green-50 rounded-lg">
                    <div className="text-2xl font-bold text-green-600 mb-1">
                        {completedJobs}
                    </div>
                    <div className="text-xs text-gray-600">Completed</div>
                </div>

                <div className="p-3 bg-blue-50 rounded-lg">
                    <div className="text-2xl font-bold text-blue-600 mb-1">
                        {runningJobs}
                    </div>
                    <div className="text-xs text-gray-600">Running</div>
                </div>

                <div className="p-3 bg-yellow-50 rounded-lg">
                    <div className="text-2xl font-bold text-yellow-600 mb-1">
                        {waitingJobs}
                    </div>
                    <div className="text-xs text-gray-600">Waiting</div>
                </div>
            </div>
        </Card>
    )
}