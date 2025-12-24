import React from 'react';
import { Play, Pause, RotateCcw, Shuffle, SkipForward, ChevronDown } from 'lucide-react';
import { Button } from "@/components/ui/button"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

const SortControls = ({
    algorithm, setAlgorithm, algorithmsInfo,
    arraySize, setArraySize,
    speed, setSpeed,
    customInput, setCustomInput, handleCustomInput,
    isPlaying, isSorted,
    reset, generateRandomArray,
    stepMode, setStepMode,
    currentStep, stepsLength,
    nextStep, pauseSorting, resumeSorting, startSorting
}) => {
    return (
        <div className="bg-white rounded-2xl shadow-xl p-6 mb-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
                <div>
                    <label className="block text-sm font-medium ml-1 text-gray-700 mb-2">
                        Algorithm
                    </label>
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Button variant="outline" className="w-full justify-between" disabled={isPlaying}>
                                {algorithmsInfo[algorithm]?.name || "Select Algorithm"}
                                <ChevronDown className="ml-2 h-4 w-4 opacity-50" />
                            </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent className="w-98">
                            <DropdownMenuLabel>Algorithms</DropdownMenuLabel>
                            <DropdownMenuSeparator />
                            {Object.entries(algorithmsInfo).map(([key, value]) => (
                                <DropdownMenuItem
                                    key={key}
                                    onClick={() => {
                                        setAlgorithm(key);
                                        reset();
                                    }}
                                >
                                    {value.name}
                                </DropdownMenuItem>
                            ))}
                        </DropdownMenuContent>
                    </DropdownMenu>
                </div>

                <div>
                    <label className="block text-sm font-medium ml-1 text-gray-700 mb-2">
                        Array Size: {arraySize}
                    </label>
                    <div className="flex items-center h-10">
                        <input
                            type="range"
                            min="10"
                            max="100"
                            value={arraySize}
                            onChange={(e) => setArraySize(parseInt(e.target.value))}
                            disabled={isPlaying}
                            className="w-full"
                        />
                    </div>
                </div>

                <div>
                    <label className="block text-sm font-medium ml-1 text-gray-700 mb-2">
                        Speed: {speed}
                    </label>
                    <div className="flex items-center h-10">
                        <input
                            type="range"
                            min="1"
                            max="100"
                            value={speed}
                            onChange={(e) => setSpeed(parseInt(e.target.value))}
                            className="w-full"
                        />
                    </div>
                </div>
            </div>

            <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                    Custom Array (comma-separated values)
                </label>
                <div className="flex gap-2">
                    <input
                        type="text"
                        value={customInput}
                        onChange={(e) => setCustomInput(e.target.value)}
                        placeholder="e.g., 50,30,80,20,100"
                        disabled={isPlaying}
                        className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                    <button
                        onClick={handleCustomInput}
                        disabled={isPlaying}
                        className="px-6 py-2 bg-purple-500 text-white rounded-lg hover:bg-purple-600 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
                    >
                        Apply
                    </button>
                </div>
            </div>

            <div className="flex flex-wrap gap-3 mb-6">
                <button
                    onClick={stepMode ? nextStep : (isPlaying ? pauseSorting : (currentStep > 0 ? resumeSorting : startSorting))}
                    disabled={isPlaying && !stepMode}
                    className="flex items-center gap-2 px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
                >
                    {isSorted ? (
                        <>
                            <Play size={20} />
                            Already Sorted
                        </>
                    ) : stepMode ? (
                        <>
                            <SkipForward size={20} />
                            Next Step
                        </>
                    ) : isPlaying ? (
                        <>
                            <Pause size={20} />
                            Pause
                        </>
                    ) : (
                        <>
                            <Play size={20} />
                            {currentStep > 0 ? 'Resume' : 'Start'}
                        </>
                    )}
                </button>

                <button
                    onClick={() => {
                        setStepMode(!stepMode);
                    }}
                    disabled={isPlaying}
                    className={`px-6 py-2 rounded-lg transition-colors ${stepMode
                        ? 'bg-orange-500 text-white hover:bg-orange-600'
                        : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                        } disabled:bg-gray-300 disabled:cursor-not-allowed`}
                >
                    {stepMode ? 'Step Mode: ON' : 'Step Mode: OFF'}
                </button>

                <button
                    onClick={generateRandomArray}
                    disabled={isPlaying}
                    className="flex items-center gap-2 px-6 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
                >
                    <Shuffle size={20} />
                    Shuffle
                </button>

                <button
                    onClick={reset}
                    className="flex items-center gap-2 px-6 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
                >
                    <RotateCcw size={20} />
                    Reset
                </button>
            </div>
        </div>
    );
};

export default SortControls;
