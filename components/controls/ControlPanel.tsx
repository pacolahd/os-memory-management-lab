'use client'

import { Algorithm, SimulationSpeed, SimulationState } from "@/types/intex"
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import {
    Play,
    Pause,
    SkipForward,
    RotateCcw,
    FastForward,
    Zap,
    Turtle,
    Rabbit
} from 'lucide-react'

interface ControlPanelProps {
    state: SimulationState
    algorithm: Algorithm
    speed: SimulationSpeed
    currentTime: number
    canStart: boolean
    canPause: boolean
    canStep: boolean
    canReset: boolean
    onStart: () => void
    onPause: () => void
    onStep: () => void
    onReset: () => void
    onAlgorithmChange: (algorithm: Algorithm) => void
    onSpeedChange: (speed: SimulationSpeed) => void
    onRunToCompletion?: () => void
}

export function ControlPanel({
                                 state,
                                 algorithm,
                                 speed,
                                 currentTime,
                                 canStart,
                                 canPause,
                                 canStep,
                                 canReset,
                                 onStart,
                                 onPause,
                                 onStep,
                                 onReset,
                                 onAlgorithmChange,
                                 onSpeedChange,
                                 onRunToCompletion
                             }: ControlPanelProps) {

    const getStateDisplay = () => {
        switch (state) {
            case 'running':
                return <Badge className="bg-green-600">Running</Badge>
            case 'paused':
                return <Badge className="bg-yellow-600">Paused</Badge>
            case 'completed':
                return <Badge className="bg-blue-600">Completed</Badge>
            case 'idle':
                return <Badge variant="outline">Idle</Badge>
            default:
                return <Badge variant="outline">Unknown</Badge>
        }
    }

    return (
        <Card className="p-6">
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
                <div>
                    <h2 className="text-2xl font-bold mb-1">Simulation Control</h2>
                    <div className="flex items-center gap-3 text-sm">
                        <span className="text-gray-600">Status:</span>
                        {getStateDisplay()}
                        <Separator orientation="vertical" className="h-4" />
                        <span className="text-gray-600">Time:</span>
                        <span className="font-mono font-semibold">{currentTime}</span>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Playback Controls */}
                <div>
                    <h3 className="font-semibold mb-3 text-sm text-gray-700">Playback</h3>
                    <div className="space-y-2">
                        {/* Start/Pause */}
                        {canStart && (
                            <Button
                                onClick={onStart}
                                className="w-full"
                                size="lg"
                            >
                                <Play className="w-4 h-4 mr-2" />
                                Start
                            </Button>
                        )}

                        {canPause && (
                            <Button
                                onClick={onPause}
                                className="w-full"
                                size="lg"
                                variant="secondary"
                            >
                                <Pause className="w-4 h-4 mr-2" />
                                Pause
                            </Button>
                        )}

                        {/* Step */}
                        <Button
                            onClick={onStep}
                            disabled={!canStep}
                            className="w-full"
                            variant="outline"
                        >
                            <SkipForward className="w-4 h-4 mr-2" />
                            Step Forward
                        </Button>

                        {/* Run to Completion */}
                        {onRunToCompletion && (
                            <Button
                                onClick={onRunToCompletion}
                                disabled={!canStep}
                                className="w-full"
                                variant="outline"
                            >
                                <FastForward className="w-4 h-4 mr-2" />
                                Run to Completion
                            </Button>
                        )}

                        {/* Reset */}
                        <Button
                            onClick={onReset}
                            disabled={!canReset}
                            className="w-full"
                            variant="destructive"
                        >
                            <RotateCcw className="w-4 h-4 mr-2" />
                            Reset
                        </Button>
                    </div>
                </div>

                {/* Algorithm Selection */}
                <div>
                    <h3 className="font-semibold mb-3 text-sm text-gray-700">Algorithm</h3>
                    <div className="space-y-2">
                        <Button
                            onClick={() => onAlgorithmChange('first-fit')}
                            variant={algorithm === 'first-fit' ? 'default' : 'outline'}
                            className="w-full justify-start"
                            disabled={state === 'running'}
                        >
                            <div className="text-left">
                                <div className="font-semibold">First-Fit</div>
                                <div className="text-xs opacity-80">
                                    Allocates to first suitable block
                                </div>
                            </div>
                        </Button>

                        <Button
                            onClick={() => onAlgorithmChange('best-fit')}
                            variant={algorithm === 'best-fit' ? 'default' : 'outline'}
                            className="w-full justify-start"
                            disabled={state === 'running'}
                        >
                            <div className="text-left">
                                <div className="font-semibold">Best-Fit</div>
                                <div className="text-xs opacity-80">
                                    Allocates to smallest suitable block
                                </div>
                            </div>
                        </Button>

                        {state === 'running' && (
                            <p className="text-xs text-gray-500 mt-2">
                                Pause simulation to change algorithm
                            </p>
                        )}
                    </div>
                </div>

                {/* Speed Control */}
                <div>
                    <h3 className="font-semibold mb-3 text-sm text-gray-700">Speed</h3>
                    <div className="space-y-2">
                        <Button
                            onClick={() => onSpeedChange('slow')}
                            variant={speed === 'slow' ? 'default' : 'outline'}
                            className="w-full justify-start"
                        >
                            <Turtle className="w-4 h-4 mr-2" />
                            <div className="text-left">
                                <div className="font-semibold">Slow</div>
                                <div className="text-xs opacity-80">1 second per step</div>
                            </div>
                        </Button>

                        <Button
                            onClick={() => onSpeedChange('medium')}
                            variant={speed === 'medium' ? 'default' : 'outline'}
                            className="w-full justify-start"
                        >
                            <Rabbit className="w-4 h-4 mr-2" />
                            <div className="text-left">
                                <div className="font-semibold">Medium</div>
                                <div className="text-xs opacity-80">0.5 seconds per step</div>
                            </div>
                        </Button>

                        <Button
                            onClick={() => onSpeedChange('fast')}
                            variant={speed === 'fast' ? 'default' : 'outline'}
                            className="w-full justify-start"
                        >
                            <Zap className="w-4 h-4 mr-2" />
                            <div className="text-left">
                                <div className="font-semibold">Fast</div>
                                <div className="text-xs opacity-80">0.2 seconds per step</div>
                            </div>
                        </Button>
                    </div>
                </div>
            </div>
        </Card>
    )
}