'use client'

import { SimulationEvent } from "@/types/intex"
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { ScrollArea } from '@/components/ui/scroll-area'
import { FileText, CheckCircle2, AlertCircle, Clock, Info } from 'lucide-react'
import { cn } from '@/lib/utils'

interface EventLogProps {
    events: SimulationEvent[]
    maxHeight?: string
    showTime?: boolean
}

export function EventLog({ events, maxHeight = "400px", showTime = true }: EventLogProps) {
    const getEventIcon = (type: SimulationEvent['type']) => {
        switch (type) {
            case 'allocation':
                return <CheckCircle2 className="w-4 h-4 text-green-600" />
            case 'completion':
                return <CheckCircle2 className="w-4 h-4 text-blue-600" />
            case 'waiting':
                return <AlertCircle className="w-4 h-4 text-yellow-600" />
            case 'system':
                return <Info className="w-4 h-4 text-gray-600" />
            default:
                return <Info className="w-4 h-4 text-gray-600" />
        }
    }

    const getEventColor = (type: SimulationEvent['type']) => {
        switch (type) {
            case 'allocation':
                return 'bg-green-50 border-green-200'
            case 'completion':
                return 'bg-blue-50 border-blue-200'
            case 'waiting':
                return 'bg-yellow-50 border-yellow-200'
            case 'system':
                return 'bg-gray-50 border-gray-200'
            default:
                return 'bg-gray-50 border-gray-200'
        }
    }

    const getTypeBadgeColor = (type: SimulationEvent['type']) => {
        switch (type) {
            case 'allocation':
                return 'bg-green-100 text-green-800'
            case 'completion':
                return 'bg-blue-100 text-blue-800'
            case 'waiting':
                return 'bg-yellow-100 text-yellow-800'
            case 'system':
                return 'bg-gray-100 text-gray-800'
            default:
                return 'bg-gray-100 text-gray-800'
        }
    }

    // Reverse to show newest first
    const reversedEvents = [...events].reverse()

    return (
        <Card className="p-4">
            {/* Header */}
            <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                    <FileText className="w-5 h-5" />
                    <h3 className="text-lg font-semibold">Event Log</h3>
                </div>
                <Badge variant="outline">
                    {events.length} {events.length === 1 ? 'event' : 'events'}
                </Badge>
            </div>

            {/* Events List */}
            {events.length === 0 ? (
                <div className="text-center py-8 text-gray-400">
                    <FileText className="w-12 h-12 mx-auto mb-2 opacity-50" />
                    <p>No events yet</p>
                    <p className="text-xs mt-1">Events will appear here as the simulation runs</p>
                </div>
            ) : (
                <ScrollArea style={{ height: maxHeight }} className="pr-4">
                    <div className="space-y-2">
                        {reversedEvents.map((event, index) => (
                            <div
                                key={`${event.time}-${index}`}
                                className={cn(
                                    "p-3 rounded-lg border transition-all",
                                    getEventColor(event.type)
                                )}
                            >
                                <div className="flex items-start gap-3">
                                    {/* Icon */}
                                    <div className="flex-shrink-0 mt-0.5">
                                        {getEventIcon(event.type)}
                                    </div>

                                    {/* Content */}
                                    <div className="flex-1 min-w-0">
                                        <div className="flex items-center gap-2 mb-1">
                                            {showTime && (
                                                <div className="flex items-center gap-1 text-xs text-gray-600">
                                                    <Clock className="w-3 h-3" />
                                                    <span className="font-mono">T={event.time}</span>
                                                </div>
                                            )}

                                            <Badge
                                                variant="outline"
                                                className={cn("text-xs capitalize", getTypeBadgeColor(event.type))}
                                            >
                                                {event.type}
                                            </Badge>

                                            {event.jobId && (
                                                <Badge variant="outline" className="text-xs">
                                                    Job #{event.jobId}
                                                </Badge>
                                            )}

                                            {event.blockId && (
                                                <Badge variant="outline" className="text-xs">
                                                    Block #{event.blockId}
                                                </Badge>
                                            )}
                                        </div>

                                        <p className="text-sm text-gray-700 break-words">
                                            {event.message}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </ScrollArea>
            )}

            {/* Footer Info */}
            {events.length > 0 && (
                <div className="mt-4 pt-4 border-t border-gray-200">
                    <div className="grid grid-cols-4 gap-2 text-center text-xs">
                        <div>
                            <div className="font-semibold text-green-600">
                                {events.filter(e => e.type === 'allocation').length}
                            </div>
                            <div className="text-gray-600">Allocations</div>
                        </div>
                        <div>
                            <div className="font-semibold text-blue-600">
                                {events.filter(e => e.type === 'completion').length}
                            </div>
                            <div className="text-gray-600">Completions</div>
                        </div>
                        <div>
                            <div className="font-semibold text-yellow-600">
                                {events.filter(e => e.type === 'waiting').length}
                            </div>
                            <div className="text-gray-600">Waiting</div>
                        </div>
                        <div>
                            <div className="font-semibold text-gray-600">
                                {events.filter(e => e.type === 'system').length}
                            </div>
                            <div className="text-gray-600">System</div>
                        </div>
                    </div>
                </div>
            )}
        </Card>
    )
}