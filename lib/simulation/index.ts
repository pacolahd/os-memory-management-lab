// ============================================
// SIMULATION MODULE EXPORTS
// ============================================

// Main simulator functions
export {
    createSimulationContext,
    resetSimulation,
    changeAlgorithm,
    stepSimulation,
    runSimulationToCompletion,
    getSimulationProgress,
    getSimulationStatus,
    createSnapshot
} from './simulator'

// Statistics functions
export {
    createInitialStatistics,
    updateOnJobCompletion,
    recordQueueLength,
    recordMemoryUtilization,
    recordThroughput,
    calculateFinalStatistics,
    getStatisticsSummary,
    compareStatistics,
    exportStatisticsToCSV
} from './statistics'

// Event handler functions
export {
    processNewArrivals,
    checkForCompletions,
    processWaitingQueue,
    updateRunningJobs,
    updateWaitingQueue,
    simulationStep,
    isSimulationComplete
} from './eventHandler'