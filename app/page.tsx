'use client'

import { useSimulation } from '@/hooks'
import { ControlPanel, ExportControls } from '@/components/controls'
import { MemoryGrid, JobQueue, RunningJobs, EventLog } from '@/components/simulation'
import { StatsDashboard, StatusIndicator } from '@/components/statistics'
import { Separator } from '@/components/ui/separator'
import { Cpu } from 'lucide-react'

export default function Home() {
    // Initialize simulation with First-Fit algorithm
    const sim = useSimulation('first-fit')

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
            {/* Header */}
            <header className="bg-white border-b border-gray-200 shadow-sm">
                <div className="container mx-auto px-4 py-6">
                    <div className="flex items-center gap-3">
                        <div className="p-3 bg-blue-600 rounded-lg">
                            <Cpu className="w-8 h-8 text-white" />
                        </div>
                        <div>
                            <h1 className="text-3xl font-bold text-gray-900">
                                Memory Allocation Simulator
                            </h1>
                            <p className="text-sm text-gray-600">
                                CS433 Operating Systems - First-Fit vs Best-Fit Algorithm Comparison
                            </p>
                        </div>
                    </div>
                </div>
            </header>

            {/* Main Content */}
            <main className="container mx-auto px-4 py-8">
                <div className="space-y-6">
                    {/* Status Indicator */}
                    <StatusIndicator
                        state={sim.state}
                        currentTime={sim.currentTime}
                        progress={sim.status.progress}
                        completedJobs={sim.completedJobs.length}
                        totalJobs={25}
                        runningJobs={sim.runningJobs.length}
                        waitingJobs={sim.waitingQueue.length}
                    />

                    {/* Control Panel */}
                    <ControlPanel
                        state={sim.state}
                        algorithm={sim.algorithm}
                        speed={sim.speed}
                        currentTime={sim.currentTime}
                        canStart={sim.canStart}
                        canPause={sim.canPause}
                        canStep={sim.canStep}
                        canReset={sim.canReset}
                        onStart={sim.start}
                        onPause={sim.pause}
                        onStep={sim.step}
                        onReset={sim.reset}
                        onAlgorithmChange={sim.setAlgorithm}
                        onSpeedChange={sim.setSpeed}
                        onRunToCompletion={sim.runToCompletion}
                    />

                    <Separator />

                    {/* Main Grid Layout */}
                    <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
                        {/* Left Column - Memory Visualization */}
                        <div className="xl:col-span-2 space-y-6">
                            <MemoryGrid
                                memoryBlocks={sim.memoryBlocks}
                                runningJobs={sim.runningJobs}
                                showDetails={true}
                            />

                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                                <RunningJobs
                                    jobs={sim.runningJobs}
                                    compact={false}
                                />

                                <JobQueue
                                    jobs={sim.waitingQueue}
                                    maxDisplay={5}
                                    compact={false}
                                />
                            </div>
                        </div>

                        {/* Right Column - Statistics & Events */}
                        <div className="space-y-6">
                            <StatsDashboard
                                statistics={sim.statistics}
                                currentTime={sim.currentTime}
                                jobsCompleted={sim.completedJobs.length}
                                jobsWaiting={sim.waitingQueue.length}
                                jobsRunning={sim.runningJobs.length}
                            />

                            <ExportControls context={sim.context} />

                            <EventLog
                                events={sim.events}
                                maxHeight="500px"
                                showTime={true}
                            />
                        </div>
                    </div>
                </div>
            </main>

            {/* Footer */}
            <footer className="bg-white border-t border-gray-200 mt-12">
                <div className="container mx-auto px-4 py-6">
                    <div className="text-center text-sm text-gray-600">
                        <p className="mb-2">
                            Built with Next.js 15, React 19, TypeScript, and Tailwind CSS 4
                        </p>
                        <p className="text-xs text-gray-500">
                            Simulating {sim.algorithm === 'first-fit' ? 'First-Fit' : 'Best-Fit'} memory allocation •
                            {' '}25 jobs • 10 memory blocks • 50,000 bytes total memory
                        </p>
                    </div>
                </div>
            </footer>
        </div>
    )
}