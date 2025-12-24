export const selectionSort = (arr) => {
    const steps = [];
    let comparisonsCount = 0;
    let swapsCount = 0;

    for (let i = 0; i < arr.length - 1; i++) {
        let minIdx = i;

        for (let j = i + 1; j < arr.length; j++) {
            comparisonsCount++;
            steps.push({
                array: [...arr],
                highlight: [minIdx, j],
                sorted: Array.from({ length: i }, (_, k) => k),
                comparisons: comparisonsCount,
                swaps: swapsCount
            });

            if (arr[j] < arr[minIdx]) {
                minIdx = j;
            }
        }

        if (minIdx !== i) {
            [arr[i], arr[minIdx]] = [arr[minIdx], arr[i]];
            swapsCount++;
            steps.push({
                array: [...arr],
                highlight: [i, minIdx],
                sorted: Array.from({ length: i + 1 }, (_, k) => k),
                comparisons: comparisonsCount,
                swaps: swapsCount
            });
        }
    }

    steps.push({
        array: [...arr],
        highlight: [],
        sorted: Array.from({ length: arr.length }, (_, i) => i),
        comparisons: comparisonsCount,
        swaps: swapsCount
    });

    return steps;
};
