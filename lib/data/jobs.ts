import { Job } from '@/types/intex'

// ============================================
// JOB STREAM DATA
// ============================================

/**
 * Job stream data from the exercise
 * All 25 jobs with their size and duration requirements
 */
const JOB_DATA: { id: number; size: number; duration: number }[] = [
    { id: 1, size: 5760, duration: 5 },
    { id: 2, size: 4190, duration: 4 },
    { id: 3, size: 3290, duration: 8 },
    { id: 4, size: 2030, duration: 2 },
    { id: 5, size: 2550, duration: 2 },
    { id: 6, size: 6990, duration: 6 },
    { id: 7, size: 8940, duration: 8 },
    { id: 8, size: 740, duration: 10 },
    { id: 9, size: 3930, duration: 7 },
    { id: 10, size: 6890, duration: 6 },
    { id: 11, size: 6580, duration: 5 },
    { id: 12, size: 3820, duration: 8 },
    { id: 13, size: 9140, duration: 9 },
    { id: 14, size: 420, duration: 10 },
    { id: 15, size: 220, duration: 10 },
    { id: 16, size: 7540, duration: 7 },
    { id: 17, size: 3210, duration: 3 },
    { id: 18, size: 1380, duration: 1 },
    { id: 19, size: 9850, duration: 9 },
    { id: 20, size: 3610, duration: 3 },
    { id: 21, size: 7540, duration: 7 },
    { id: 22, size: 2710, duration: 2 },
    { id: 23, size: 8390, duration: 8 },
    { id: 24, size: 5950, duration: 5 },
    { id: 25, size: 760, duration: 10 },
]

/**
 * Get initial job stream (all jobs ready to arrive at time 0)
 * In batch processing, all jobs typically arrive at the same time
 * @returns Array of initialized jobs
 */
export function getInitialJobs(): Job[] {
    return JOB_DATA.map(jobData => ({
        id: jobData.id,
        sizeRequired: jobData.size,
        duration: jobData.duration,
        timeRemaining: jobData.duration,
        arrivalTime: 0, // All arrive at time 0 (batch processing)
        startTime: undefined,
        finishTime: undefined,
        waitTime: 0,
        allocatedBlock: undefined,
        internalFragmentation: 0,
    }))
}

/**
 * Get a deep copy of jobs array (useful for resetting)
 * @param jobs - Current jobs array
 * @returns Deep copy of jobs
 */
export function cloneJobs(jobs: Job[]): Job[] {
    return jobs.map(job => ({ ...job }))
}

/**
 * Get job by ID
 * @param jobs - Array of jobs
 * @param id - Job ID to find
 * @returns Job or undefined
 */
export function getJobById(jobs: Job[], id: number): Job | undefined {
    return jobs.find(job => job.id === id)
}

/**
 * Sort jobs by a specific criterion
 * @param jobs - Array of jobs to sort
 * @param criterion - Sort criterion
 * @returns Sorted array of jobs
 */
export function sortJobs(
    jobs: Job[],
    criterion: 'id' | 'size' | 'duration' | 'waitTime'
): Job[] {
    return [...jobs].sort((a, b) => {
        switch (criterion) {
            case 'id':
                return a.id - b.id
            case 'size':
                return a.sizeRequired - b.sizeRequired
            case 'duration':
                return a.duration - b.duration
            case 'waitTime':
                return a.waitTime - b.waitTime
            default:
                return 0
        }
    })
}

/**
 * Get jobs that can potentially fit in a given memory size
 * @param jobs - Array of jobs
 * @param maxSize - Maximum memory size
 * @returns Jobs that could fit
 */
export function getJobsThatFit(jobs: Job[], maxSize: number): Job[] {
    return jobs.filter(job => job.sizeRequired <= maxSize)
}

/**
 * Calculate total size required by all jobs
 * @param jobs - Array of jobs
 * @returns Total memory required
 */
export function getTotalMemoryRequired(jobs: Job[]): number {
    return jobs.reduce((sum, job) => sum + job.sizeRequired, 0)
}

/**
 * Get statistics about job sizes
 * @param jobs - Array of jobs
 * @returns Object with min, max, average size
 */
export function getJobSizeStats(jobs: Job[]) {
    if (jobs.length === 0) return { min: 0, max: 0, average: 0 }

    const sizes = jobs.map(job => job.sizeRequired)
    return {
        min: Math.min(...sizes),
        max: Math.max(...sizes),
        average: sizes.reduce((a, b) => a + b, 0) / sizes.length,
    }
}

/**
 * Get statistics about job durations
 * @param jobs - Array of jobs
 * @returns Object with min, max, average duration
 */
export function getJobDurationStats(jobs: Job[]) {
    if (jobs.length === 0) return { min: 0, max: 0, average: 0 }

    const durations = jobs.map(job => job.duration)
    return {
        min: Math.min(...durations),
        max: Math.max(...durations),
        average: durations.reduce((a, b) => a + b, 0) / durations.length,
    }
}

/**
 * Total number of jobs in the stream
 */
export const TOTAL_JOBS = JOB_DATA.length