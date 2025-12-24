export const quickSort = (arr) => {
    const steps = [];
    let comparisonsCount = 0;
    let swapsCount = 0;
    const sortedSet = new Set();

    const partition = (low, high) => {
        const pivot = arr[high];
        let i = low - 1;

        for (let j = low; j < high; j++) {
            comparisonsCount++;
            steps.push({
                array: [...arr],
                highlight: [j, high],
                sorted: Array.from(sortedSet),
                comparisons: comparisonsCount,
                swaps: swapsCount
            });

            if (arr[j] < pivot) {
                i++;
                [arr[i], arr[j]] = [arr[j], arr[i]];
                swapsCount++;
                steps.push({
                    array: [...arr],
                    highlight: [i, j],
                    sorted: Array.from(sortedSet),
                    comparisons: comparisonsCount,
                    swaps: swapsCount
                });
            }
        }

        [arr[i + 1], arr[high]] = [arr[high], arr[i + 1]];
        swapsCount++;
        sortedSet.add(i + 1);
        steps.push({
            array: [...arr],
            highlight: [i + 1, high],
            sorted: Array.from(sortedSet),
            comparisons: comparisonsCount,
            swaps: swapsCount
        });

        return i + 1;
    };

    const quickSortHelper = (low, high) => {
        if (low < high) {
            const pi = partition(low, high);
            quickSortHelper(low, pi - 1);
            quickSortHelper(pi + 1, high);
        } else if (low === high) {
            sortedSet.add(low);
        }
    };

    quickSortHelper(0, arr.length - 1);

    steps.push({
        array: [...arr],
        highlight: [],
        sorted: Array.from({ length: arr.length }, (_, i) => i),
        comparisons: comparisonsCount,
        swaps: swapsCount
    });

    return steps;
};
