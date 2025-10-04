'use client'

import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Download, FileText, FileJson, Copy } from 'lucide-react'
import { useSimulationExport } from '@/hooks'
import { SimulationContext } from "@/types/intex"
import { useState } from 'react'

interface ExportControlsProps {
    context: SimulationContext
}

export function ExportControls({ context }: ExportControlsProps) {
    const { downloadCSV, downloadReport, downloadJobsJSON, copyToClipboard } = useSimulationExport(context)
    const [copied, setCopied] = useState(false)

    const handleCopy = async () => {
        const success = await copyToClipboard()
        if (success) {
            setCopied(true)
            setTimeout(() => setCopied(false), 2000)
        }
    }

    return (
        <Card className="p-6">
            <div className="flex items-center gap-2 mb-4">
                <Download className="w-5 h-5" />
                <h3 className="text-lg font-semibold">Export Results</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <Button
                    onClick={downloadCSV}
                    variant="outline"
                    className="w-full justify-start"
                    disabled={context.statistics.totalJobsCompleted === 0}
                >
                    <FileText className="w-4 h-4 mr-2" />
                    Download CSV
                </Button>

                <Button
                    onClick={downloadReport}
                    variant="outline"
                    className="w-full justify-start"
                    disabled={context.statistics.totalJobsCompleted === 0}
                >
                    <FileText className="w-4 h-4 mr-2" />
                    Download Report
                </Button>

                <Button
                    onClick={downloadJobsJSON}
                    variant="outline"
                    className="w-full justify-start"
                    disabled={context.completedJobs.length === 0}
                >
                    <FileJson className="w-4 h-4 mr-2" />
                    Download Jobs JSON
                </Button>

                <Button
                    onClick={handleCopy}
                    variant="outline"
                    className="w-full justify-start"
                    disabled={context.statistics.totalJobsCompleted === 0}
                >
                    <Copy className="w-4 h-4 mr-2" />
                    {copied ? 'Copied!' : 'Copy Summary'}
                </Button>
            </div>

            {context.statistics.totalJobsCompleted === 0 && (
                <p className="text-xs text-gray-500 mt-3 text-center">
                    Complete some jobs to export results
                </p>
            )}
        </Card>
    )
}