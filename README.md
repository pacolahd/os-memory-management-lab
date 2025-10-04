# Memory Allocation Simulator

Interactive simulation of First-Fit and Best-Fit memory allocation algorithms for CS433 Operating Systems course.

## Features

✅ **Visual Memory Management**
- Real-time visualization of 10 memory blocks
- Color-coded allocation status
- Internal fragmentation display

✅ **Two Allocation Algorithms**
- First-Fit: Allocates to first suitable block
- Best-Fit: Allocates to smallest suitable block

✅ **Complete Simulation Engine**
- Event-driven architecture
- FIFO queue management
- Automatic time progression

✅ **Performance Metrics**
1. Throughput (jobs per time unit)
2. Storage Utilization (partition usage)
3. Waiting Queue Length (average & max)
4. Waiting Time in Queue (average & max)
5. Internal Fragmentation (total & average)

✅ **Interactive Controls**
- Play/Pause simulation
- Step-by-step execution
- Run to completion
- Adjustable speed (slow/medium/fast)
- Reset functionality

✅ **Export Capabilities**
- Download statistics as CSV
- Export full report as text
- Export job data as JSON
- Copy summary to clipboard

## Getting Started

### Prerequisites
- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Clone the repository and navigate to the project directory

2. Install dependencies:
```bash
npm install
```

### Running the Application

1. Start the development server:
```bash
npm run dev
```

2. Open your browser and navigate to:
```
http://localhost:3000
```

### Building for Production

```bash
npm run build
npm start
```

## How to Use

### Basic Usage

1. **Select Algorithm**
    - Choose between First-Fit or Best-Fit
    - Algorithm can only be changed when simulation is paused/idle

2. **Control Simulation**
    - **Start**: Begin automatic simulation
    - **Pause**: Pause at current state
    - **Step**: Execute one time unit
    - **Reset**: Return to initial state

3. **Adjust Speed**
    - Slow: 1 second per time unit
    - Medium: 0.5 seconds per time unit
    - Fast: 0.2 seconds per time unit

4. **Monitor Progress**
    - Watch memory blocks fill and free
    - Track jobs in waiting queue
    - View running jobs with progress bars
    - Review event log for detailed history

5. **Analyze Results**
    - View real-time statistics
    - Compare performance metrics
    - Export data for further analysis

### Understanding the Visualization

**Memory Blocks:**
- 🔵 Blue bar = Used space (actual job size)
- 🔴 Red bar = Wasted space (internal fragmentation)
- ⚪ Gray = Free space

**Job States:**
- 🟡 Yellow = Waiting in queue
- 🔵 Blue = Currently running
- 🟢 Green = Completed

**Queue Order:**
- Jobs are processed in FIFO (First In, First Out) order
- Position numbers show queue placement

## Project Structure

```
├── app/                    # Next.js app directory
│   ├── page.tsx           # Main simulation page
│   ├── layout.tsx         # Root layout
│   └── globals.css        # Global styles
│
├── components/            # React components
│   ├── simulation/        # Memory & job visualization
│   ├── controls/          # Control panel & export
│   └── statistics/        # Stats dashboard & metrics
│
├── lib/                   # Core logic
│   ├── algorithms/        # First-Fit & Best-Fit
│   ├── simulation/        # Event loop & statistics
│   └── data/             # Jobs & memory blocks data
│
├── hooks/                 # Custom React hooks
│   ├── useSimulation.ts  # Main simulation hook
│   ├── useSimulationExport.ts
│   └── useSimulationFormatters.ts
│
└── types/                 # TypeScript type definitions
    └── index.ts          # All interfaces & types
```

## Technical Details

### Technologies Used
- **Framework**: Next.js 15 (App Router)
- **UI Library**: React 19
- **Language**: TypeScript
- **Styling**: Tailwind CSS 4
- **Components**: shadcn/ui
- **Icons**: Lucide React

### Key Algorithms

**First-Fit:**
- Searches memory blocks in address order
- Allocates to first block large enough
- Fast allocation time
- May cause external fragmentation

**Best-Fit:**
- Searches all memory blocks
- Allocates to smallest suitable block
- Minimizes internal fragmentation
- Slower allocation time

### Simulation Data
- **Jobs**: 25 jobs with varying sizes (220 - 9850 bytes)
- **Memory**: 10 blocks with sizes (500 - 9500 bytes)
- **Total Memory**: 50,000 bytes
- **Processing**: Batch processing (all jobs arrive at time 0)

## Assignment Questions Answered

This simulation addresses all parts of the CS433 exercise:

**(a)** ✅ Event-driven simulation with First-Fit
**(b)** ✅ Best-Fit simulation (switch algorithm in UI)
**(c)** ✅ FIFO queue conflict handling explained in UI
**(d)** ✅ Job clocks and wait clocks implemented
**(e)** ✅ Event definitions and handling visualized
**(f)** ✅ Performance comparison (export results for analysis)

### Performance Metrics Measured
1. **Throughput**: Jobs completed per time unit
2. **Storage Utilization**: Partition usage statistics
3. **Queue Length**: Current, average, and maximum
4. **Wait Time**: Average and maximum waiting times
5. **Internal Fragmentation**: Total and per-job waste

## Troubleshooting

### Common Issues

**Build Errors:**
```bash
# Clear cache and reinstall
rm -rf .next node_modules
npm install
npm run dev
```

**TypeScript Errors:**
```bash
# Rebuild TypeScript
npm run build
```

**Styling Issues:**
```bash
# Ensure Tailwind CSS is properly configured
# Check app/globals.css imports
```

## Future Enhancements

Potential additions:
- Side-by-side algorithm comparison view
- Custom job stream input
- Additional allocation algorithms (Worst-Fit, Next-Fit)
- Historical simulation playback
- Advanced statistics charts (Recharts integration)
- Dark mode support

## Course Information

**Course**: CS433 Operating Systems
**Semester**: 2025/2026 Semester I
**Institution**: Ashesi University
**Topic**: Memory Management - Fixed Partition Allocation

## License

Educational project for CS433 Operating Systems course.

## Acknowledgments

Built as a practical demonstration of memory allocation algorithms for operating systems education.