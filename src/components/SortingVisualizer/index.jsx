import React from 'react';
import { useSorting } from '../../hooks/useSorting';
import SortControls from './SortControls';
import StatsDisplay from './StatsDisplay';
import SortBars from './SortBars';

const SortingVisualizer = () => {
    const {
        array,
        arraySize,
        setArraySize,
        algorithm,
        setAlgorithm,
        speed,
        setSpeed,
        isPlaying,
        isSorted,
        comparisons,
        swaps,
        currentStep,
        highlightIndices,
        sortedIndices,
        customInput,
        setCustomInput,
        stepMode,
        setStepMode,
        algorithmsInfo,
        handleCustomInput,
        startSorting,
        nextStep,
        pauseSorting,
        resumeSorting,
        reset,
        stepsRef,
        generateRandomArray
    } = useSorting();

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-8">
            <div className="max-w-7xl mx-auto">
                <h1 className="text-4xl font-bold text-gray-800 mb-8 text-center">
                    Sorting Visualizer
                </h1>

                <SortControls
                    algorithm={algorithm}
                    setAlgorithm={setAlgorithm}
                    algorithmsInfo={algorithmsInfo}
                    arraySize={arraySize}
                    setArraySize={setArraySize}
                    speed={speed}
                    setSpeed={setSpeed}
                    customInput={customInput}
                    setCustomInput={setCustomInput}
                    handleCustomInput={handleCustomInput}
                    isPlaying={isPlaying}
                    isSorted={isSorted}
                    reset={reset}
                    generateRandomArray={generateRandomArray}
                    stepMode={stepMode}
                    setStepMode={setStepMode}
                    currentStep={currentStep}
                    stepsLength={stepsRef.current.length}
                    nextStep={nextStep}
                    pauseSorting={pauseSorting}
                    resumeSorting={resumeSorting}
                    startSorting={startSorting}
                />

                <StatsDisplay
                    comparisons={comparisons}
                    swaps={swaps}
                    algorithm={algorithm}
                    algorithmsInfo={algorithmsInfo}
                />

                <SortBars
                    array={array}
                    highlightIndices={highlightIndices}
                    sortedIndices={sortedIndices}
                />
            </div>
        </div>
    );
};

export default SortingVisualizer;
