'use client'

import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { LucideIcon } from 'lucide-react'
import { cn } from '@/lib/utils'

interface MetricsCardProps {
    title: string
    value: string | number
    subtitle?: string
    icon?: LucideIcon
    trend?: 'up' | 'down' | 'neutral'
    trendValue?: string
    badge?: string
    color?: 'blue' | 'green' | 'yellow' | 'red' | 'purple' | 'gray'
    className?: string
}

export function MetricsCard({
                                title,
                                value,
                                subtitle,
                                icon: Icon,
                                trend,
                                trendValue,
                                badge,
                                color = 'blue',
                                className
                            }: MetricsCardProps) {

    const colorClasses = {
        blue: 'text-blue-600 bg-blue-50 border-blue-200',
        green: 'text-green-600 bg-green-50 border-green-200',
        yellow: 'text-yellow-600 bg-yellow-50 border-yellow-200',
        red: 'text-red-600 bg-red-50 border-red-200',
        purple: 'text-purple-600 bg-purple-50 border-purple-200',
        gray: 'text-gray-600 bg-gray-50 border-gray-200'
    }

    const getTrendIcon = () => {
        if (trend === 'up') return '↑'
        if (trend === 'down') return '↓'
        return '→'
    }

    const getTrendColor = () => {
        if (trend === 'up') return 'text-green-600'
        if (trend === 'down') return 'text-red-600'
        return 'text-gray-600'
    }

    return (
        <Card className={cn('p-6', className)}>
            <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-2">
                    {Icon && (
                        <div className={cn('p-2 rounded-lg', colorClasses[color])}>
                            <Icon className="w-5 h-5" />
                        </div>
                    )}
                </div>
                {badge && (
                    <Badge variant="outline">{badge}</Badge>
                )}
            </div>

            <div>
                <p className="text-sm text-gray-600 mb-1">{title}</p>
                <p className="text-3xl font-bold mb-1">{value}</p>

                <div className="flex items-center gap-2">
                    {subtitle && (
                        <p className="text-xs text-gray-500">{subtitle}</p>
                    )}

                    {trendValue && trend && (
                        <div className={cn('flex items-center gap-1 text-xs font-semibold', getTrendColor())}>
                            <span>{getTrendIcon()}</span>
                            <span>{trendValue}</span>
                        </div>
                    )}
                </div>
            </div>
        </Card>
    )
}