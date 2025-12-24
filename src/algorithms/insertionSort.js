export const insertionSort = (arr) => {
    const steps = [];
    let comparisonsCount = 0;
    let swapsCount = 0;

    for (let i = 1; i < arr.length; i++) {
        const key = arr[i];
        let j = i - 1;

        steps.push({
            array: [...arr],
            highlight: [i],
            sorted: Array.from({ length: i }, (_, k) => k),
            comparisons: comparisonsCount,
            swaps: swapsCount
        });

        while (j >= 0 && arr[j] > key) {
            comparisonsCount++;
            arr[j + 1] = arr[j];
            swapsCount++;

            steps.push({
                array: [...arr],
                highlight: [j, j + 1],
                sorted: Array.from({ length: i }, (_, k) => k),
                comparisons: comparisonsCount,
                swaps: swapsCount
            });

            j--;
        }

        if (j >= 0) comparisonsCount++;
        arr[j + 1] = key;

        steps.push({
            array: [...arr],
            highlight: [j + 1],
            sorted: Array.from({ length: i + 1 }, (_, k) => k),
            comparisons: comparisonsCount,
            swaps: swapsCount
        });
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
