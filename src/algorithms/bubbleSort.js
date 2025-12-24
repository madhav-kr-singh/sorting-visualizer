export const bubbleSort = (arr) => {
    const steps = [];
    const n = arr.length;
    let comparisonsCount = 0;
    let swapsCount = 0;

    for (let i = 0; i < n - 1; i++) {
        for (let j = 0; j < n - i - 1; j++) {
            comparisonsCount++;
            steps.push({
                array: [...arr],
                highlight: [j, j + 1],
                sorted: Array.from({ length: n - i - 1 }, (_, k) => n - 1 - k),
                comparisons: comparisonsCount,
                swaps: swapsCount
            });

            if (arr[j] > arr[j + 1]) {
                [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
                swapsCount++;
                steps.push({
                    array: [...arr],
                    highlight: [j, j + 1],
                    sorted: Array.from({ length: n - i - 1 }, (_, k) => n - 1 - k),
                    comparisons: comparisonsCount,
                    swaps: swapsCount
                });
            }
        }
    }

    steps.push({
        array: [...arr],
        highlight: [],
        sorted: Array.from({ length: n }, (_, i) => i),
        comparisons: comparisonsCount,
        swaps: swapsCount
    });

    return steps;
};
