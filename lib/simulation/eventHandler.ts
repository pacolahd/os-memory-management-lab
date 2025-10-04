import { Job, MemoryBlock, SimulationEvent, Algorithm } from "@/types/intex"
import { allocateMemory, freeMemoryBlockByJobId } from '@/lib/algorithms'

// ============================================
// EVENT HANDLING FUNCTIONS
// ============================================

/**
 * Process new job arrivals
 * In batch processing, all jobs arrive at time 0
 * This function tries to allocate memory for jobs from the job stream
 *
 * @returns Array of events that occurred
 */
export function processNewArrivals(
    jobStream: Job[],
    runningJobs: Job[],
    waitingQueue: Job[],
    memoryBlocks: MemoryBlock[],
    currentTime: number,
    algorithm: Algorithm
): SimulationEvent[] {
    const events: SimulationEvent[] = []

    // Process all jobs that should arrive at current time
    const arrivingJobs: Job[] = []
    while (jobStream.length > 0 && jobStream[0].arrivalTime <= currentTime) {
        arrivingJobs.push(jobStream.shift()!)
    }

    // Try to allocate each arriving job
    for (const job of arrivingJobs) {
        const result = allocateMemory(job, memoryBlocks, currentTime, algorithm)

        if (result.success) {
            // Job got memory - add to running list
            runningJobs.push(job)
            events.push({
                time: currentTime,
                type: 'allocation',
                message: result.message,
                jobId: job.id,
                blockId: result.blockId
            })
        } else {
            // No memory available - add to waiting queue
            waitingQueue.push(job)
            job.waitTime = 0 // Start counting wait time
            events.push({
                time: currentTime,
                type: 'waiting',
                message: `Job ${job.id} added to waiting queue (size: ${job.sizeRequired})`,
                jobId: job.id
            })
        }
    }

    return events
}

/**
 * Check for job completions
 * Jobs with timeRemaining === 0 are completed
 * Free their memory blocks and move them to completed list
 *
 * @returns Array of events that occurred
 */
export function checkForCompletions(
    runningJobs: Job[],
    completedJobs: Job[],
    memoryBlocks: MemoryBlock[],
    currentTime: number
): SimulationEvent[] {
    const events: SimulationEvent[] = []

    // Find all jobs that have finished (timeRemaining === 0)
    const completedIndices: number[] = []
    runningJobs.forEach((job, index) => {
        if (job.timeRemaining === 0) {
            completedIndices.push(index)
        }
    })

    // Process completions in reverse order to avoid index.ts issues
    for (let i = completedIndices.length - 1; i >= 0; i--) {
        const index = completedIndices[i]
        const job = runningJobs[index]

        // Set finish time
        job.finishTime = currentTime

        // Free the memory block
        const freedBlock = freeMemoryBlockByJobId(memoryBlocks, job.id)

        // Remove from running and add to completed
        runningJobs.splice(index, 1)
        completedJobs.push(job)

        events.push({
            time: currentTime,
            type: 'completion',
            message: `Job ${job.id} COMPLETED (freed Block ${freedBlock?.id}, waited: ${job.waitTime}, ran: ${job.duration})`,
            jobId: job.id,
            blockId: freedBlock?.id
        })
    }

    return events
}

/**
 * Process waiting queue
 * Try to allocate memory for jobs waiting in queue (FIFO order)
 *
 * @returns Array of events that occurred
 */
export function processWaitingQueue(
    waitingQueue: Job[],
    runningJobs: Job[],
    memoryBlocks: MemoryBlock[],
    currentTime: number,
    algorithm: Algorithm
): SimulationEvent[] {
    const events: SimulationEvent[] = []

    // Try to allocate jobs from waiting queue (FIFO)
    const stillWaiting: Job[] = []

    for (const job of waitingQueue) {
        const result = allocateMemory(job, memoryBlocks, currentTime, algorithm)

        if (result.success) {
            // Job got memory - move to running
            runningJobs.push(job)
            events.push({
                time: currentTime,
                type: 'allocation',
                message: `${result.message} (from waiting queue, waited: ${job.waitTime} time units)`,
                jobId: job.id,
                blockId: result.blockId
            })
        } else {
            // Still can't allocate - keep in queue
            stillWaiting.push(job)
        }
    }

    // Update waiting queue with jobs that are still waiting
    waitingQueue.length = 0
    waitingQueue.push(...stillWaiting)

    return events
}

/**
 * Update running jobs
 * Decrement timeRemaining for all running jobs
 */
export function updateRunningJobs(runningJobs: Job[]): void {
    for (const job of runningJobs) {
        if (job.timeRemaining > 0) {
            job.timeRemaining -= 1
        }
    }
}

/**
 * Update waiting queue
 * Increment waitTime for all waiting jobs
 */
export function updateWaitingQueue(waitingQueue: Job[]): void {
    for (const job of waitingQueue) {
        job.waitTime += 1
    }
}

/**
 * Main simulation step
 * Processes one time unit of simulation
 * This is the core event loop!
 *
 * @returns Array of all events that occurred during this time step
 */
export function simulationStep(
    jobStream: Job[],
    runningJobs: Job[],
    waitingQueue: Job[],
    completedJobs: Job[],
    memoryBlocks: MemoryBlock[],
    currentTime: number,
    algorithm: Algorithm
): SimulationEvent[] {
    const allEvents: SimulationEvent[] = []

    // STEP A: Process new arrivals (if any)
    if (currentTime === 0 || jobStream.length > 0) {
        const arrivalEvents = processNewArrivals(
            jobStream,
            runningJobs,
            waitingQueue,
            memoryBlocks,
            currentTime,
            algorithm
        )
        allEvents.push(...arrivalEvents)
    }

    // STEP B: Check for job completions
    if (runningJobs.length > 0) {
        const completionEvents = checkForCompletions(
            runningJobs,
            completedJobs,
            memoryBlocks,
            currentTime
        )
        allEvents.push(...completionEvents)
    }

    // STEP C: Process waiting queue (after completions free up memory)
    if (waitingQueue.length > 0) {
        const queueEvents = processWaitingQueue(
            waitingQueue,
            runningJobs,
            memoryBlocks,
            currentTime,
            algorithm
        )
        allEvents.push(...queueEvents)
    }

    // STEP D: Update running jobs (decrement time)
    if (runningJobs.length > 0) {
        updateRunningJobs(runningJobs)
    }

    // STEP E: Update waiting queue (increment wait time)
    if (waitingQueue.length > 0) {
        updateWaitingQueue(waitingQueue)
    }

    return allEvents
}

/**
 * Check if simulation is complete
 * Simulation is done when no jobs remain in any queue
 */
export function isSimulationComplete(
    jobStream: Job[],
    runningJobs: Job[],
    waitingQueue: Job[]
): boolean {
    return jobStream.length === 0 &&
        runningJobs.length === 0 &&
        waitingQueue.length === 0
}