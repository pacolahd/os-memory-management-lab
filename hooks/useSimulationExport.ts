'use client'

import { useCallback } from 'react'
import { SimulationContext } from "@/types/intex"
import { exportStatisticsToCSV, getStatisticsSummary } from '@/lib/simulation'

// ============================================
// EXPORT HOOKS
// ============================================

/**
 * Hook for exporting simulation results
 */
export function useSimulationExport(context: SimulationContext) {

    /**
     * Download statistics as CSV file
     */
    const downloadCSV = useCallback(() => {
        const csv = exportStatisticsToCSV(context.statistics)
        const blob = new Blob([csv], { type: 'text/csv' })
        const url = URL.createObjectURL(blob)
        const link = document.createElement('a')
        link.href = url
        link.download = `${context.algorithm}-simulation-results.csv`
        document.body.appendChild(link)
        link.click()
        document.body.removeChild(link)
        URL.revokeObjectURL(url)
    }, [context])

    /**
     * Download full report as text file
     */
    const downloadReport = useCallback(() => {
        const summary = getStatisticsSummary(context.statistics)

        const report = `
Memory Allocation Simulation Report
═══════════════════════════════════════════

Algorithm: ${context.algorithm.toUpperCase()}
Total Time: ${context.currentTime} time units
Completion Status: ${context.state}

${summary}

Memory Block Usage:
─────────────────────────────────────
${context.memoryBlocks.map(block =>
            `Block ${block.id} (${block.size} bytes): Used ${block.timesUsed} times`
        ).join('\n')}

Recent Events:
─────────────────────────────────────
${context.events.slice(-20).map(event =>
            `[Time ${event.time}] ${event.message}`
        ).join('\n')}
    `.trim()

        const blob = new Blob([report], { type: 'text/plain' })
        const url = URL.createObjectURL(blob)
        const link = document.createElement('a')
        link.href = url
        link.download = `${context.algorithm}-simulation-report.txt`
        document.body.appendChild(link)
        link.click()
        document.body.removeChild(link)
        URL.revokeObjectURL(url)
    }, [context])

    /**
     * Download completed jobs data as JSON
     */
    const downloadJobsJSON = useCallback(() => {
        const jobsData = context.completedJobs.map(job => ({
            id: job.id,
            size: job.sizeRequired,
            duration: job.duration,
            waitTime: job.waitTime,
            allocatedBlock: job.allocatedBlock,
            internalFragmentation: job.internalFragmentation,
            startTime: job.startTime,
            finishTime: job.finishTime,
            turnaroundTime: job.finishTime ? job.finishTime - job.arrivalTime : null
        }))

        const json = JSON.stringify(jobsData, null, 2)
        const blob = new Blob([json], { type: 'application/json' })
        const url = URL.createObjectURL(blob)
        const link = document.createElement('a')
        link.href = url
        link.download = `${context.algorithm}-completed-jobs.json`
        document.body.appendChild(link)
        link.click()
        document.body.removeChild(link)
        URL.revokeObjectURL(url)
    }, [context])

    /**
     * Copy statistics summary to clipboard
     */
    const copyToClipboard = useCallback(async () => {
        const summary = getStatisticsSummary(context.statistics)
        try {
            await navigator.clipboard.writeText(summary)
            return true
        } catch (err) {
            console.error('Failed to copy to clipboard:', err)
            return false
        }
    }, [context])

    return {
        downloadCSV,
        downloadReport,
        downloadJobsJSON,
        copyToClipboard
    }
}