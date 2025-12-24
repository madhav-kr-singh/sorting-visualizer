import { useState, useEffect, useRef } from 'react';
import * as sortAlgorithms from '../algorithms';

export const useSorting = () => {
    const [array, setArray] = useState([]);
    const [arraySize, setArraySize] = useState(15);
    const [algorithm, setAlgorithm] = useState('bubble');
    const [speed, setSpeed] = useState(1);
    const [isPlaying, setIsPlaying] = useState(false);
    const [isSorted, setIsSorted] = useState(false);
    const [comparisons, setComparisons] = useState(0);
    const [swaps, setSwaps] = useState(0);
    const [currentStep, setCurrentStep] = useState(0);
    const [highlightIndices, setHighlightIndices] = useState([]);
    const [sortedIndices, setSortedIndices] = useState([]);
    const [customInput, setCustomInput] = useState('');
    const [stepMode, setStepMode] = useState(false);
    const animationRef = useRef(null);
    const stepsRef = useRef([]);

    const algorithmsInfo = {
        bubble: { name: 'Bubble Sort', time: 'O(n²)', space: 'O(1)' },
        quick: { name: 'Quick Sort', time: 'O(n log n)', space: 'O(log n)' },
        merge: { name: 'Merge Sort', time: 'O(n log n)', space: 'O(n)' },
        insertion: { name: 'Insertion Sort', time: 'O(n²)', space: 'O(1)' },
        selection: { name: 'Selection Sort', time: 'O(n²)', space: 'O(1)' }
    };

    useEffect(() => {
        generateRandomArray();
    }, [arraySize]);

    const generateRandomArray = () => {
        const newArray = Array.from({ length: arraySize }, () =>
            Math.floor(Math.random() * 400) + 10
        );
        setArray(newArray);
        resetState();
    };

    const resetState = (preserveStats = false) => {
        setIsPlaying(false);
        setIsSorted(false);
        if (!preserveStats) {
            setComparisons(0);
            setSwaps(0);
        }
        setCurrentStep(0);
        setHighlightIndices([]);
        setSortedIndices([]);
        stepsRef.current = [];
        if (animationRef.current) {
            clearTimeout(animationRef.current);
        }
    };

    const handleCustomInput = () => {
        const values = customInput.split(',').map(v => parseInt(v.trim())).filter(v => !isNaN(v) && v > 0);
        if (values.length > 0) {
            setArray(values);
            setArraySize(values.length);
            resetState();
        }
    };

    const startSorting = () => {
        // Reset state when starting a new sort
        setIsSorted(false);
        setComparisons(0);
        setSwaps(0);
        setCurrentStep(0);
        setHighlightIndices([]);
        setSortedIndices([]);

        const arrCopy = [...array];
        let steps;

        switch (algorithm) {
            case 'bubble':
                steps = sortAlgorithms.bubbleSort(arrCopy);
                break;
            case 'quick':
                steps = sortAlgorithms.quickSort(arrCopy);
                break;
            case 'merge':
                steps = sortAlgorithms.mergeSort(arrCopy);
                break;
            case 'insertion':
                steps = sortAlgorithms.insertionSort(arrCopy);
                break;
            case 'selection':
                steps = sortAlgorithms.selectionSort(arrCopy);
                break;
            default:
                steps = sortAlgorithms.bubbleSort(arrCopy);
        }

        stepsRef.current = steps;

        if (stepMode) {
            setIsPlaying(false);
            // Execute first step immediately in step mode
            executeStep(0);
        } else {
            setIsPlaying(true);
            animateSteps(0);
        }
    };

    const executeStep = (stepIndex) => {
        if (stepIndex >= stepsRef.current.length) {
            setIsSorted(true);
            return;
        }

        const step = stepsRef.current[stepIndex];
        setArray(step.array);
        setHighlightIndices(step.highlight);
        setSortedIndices(step.sorted);
        setComparisons(step.comparisons);
        setSwaps(step.swaps);
        setCurrentStep(stepIndex);

        if (stepIndex === stepsRef.current.length - 1) {
            setIsSorted(true);
        }
    };

    const nextStep = () => {
        if (stepsRef.current.length === 0) {
            // If no steps generated yet, start sorting
            startSorting();
        } else if (currentStep < stepsRef.current.length - 1) {
            executeStep(currentStep + 1);
        }
    };

    const animateSteps = (stepIndex) => {
        if (stepIndex >= stepsRef.current.length) {
            setIsPlaying(false);
            setIsSorted(true);
            return;
        }

        const step = stepsRef.current[stepIndex];
        setArray(step.array);
        setHighlightIndices(step.highlight);
        setSortedIndices(step.sorted);
        setComparisons(step.comparisons);
        setSwaps(step.swaps);
        setCurrentStep(stepIndex);

        const delay = 101 - speed;
        animationRef.current = setTimeout(() => {
            animateSteps(stepIndex + 1);
        }, delay);
    };

    const pauseSorting = () => {
        setIsPlaying(false);
        if (animationRef.current) {
            clearTimeout(animationRef.current);
        }
    };

    const resumeSorting = () => {
        setIsPlaying(true);
        animateSteps(currentStep + 1);
    };

    const reset = () => {
        // Reset state but preserve comparison and swap counts
        resetState(true);
        generateRandomArray();
    };

    return {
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
    };
};

