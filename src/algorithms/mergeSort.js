export const mergeSort = (arr) => {
    const steps = [];
    let comparisonsCount = 0;
    let swapsCount = 0;

    const merge = (left, mid, right) => {
        const leftArr = arr.slice(left, mid + 1);
        const rightArr = arr.slice(mid + 1, right + 1);
        let i = 0, j = 0, k = left;

        while (i < leftArr.length && j < rightArr.length) {
            comparisonsCount++;
            steps.push({
                array: [...arr],
                highlight: [left + i, mid + 1 + j],
                sorted: [],
                comparisons: comparisonsCount,
                swaps: swapsCount
            });

            if (leftArr[i] <= rightArr[j]) {
                arr[k] = leftArr[i];
                i++;
            } else {
                arr[k] = rightArr[j];
                j++;
            }
            swapsCount++;
            k++;
        }

        while (i < leftArr.length) {
            arr[k] = leftArr[i];
            i++;
            k++;
            swapsCount++;
        }

        while (j < rightArr.length) {
            arr[k] = rightArr[j];
            j++;
            k++;
            swapsCount++;
        }

        steps.push({
            array: [...arr],
            highlight: [],
            sorted: [],
            comparisons: comparisonsCount,
            swaps: swapsCount
        });
    };

    const mergeSortHelper = (left, right) => {
        if (left < right) {
            const mid = Math.floor((left + right) / 2);
            mergeSortHelper(left, mid);
            mergeSortHelper(mid + 1, right);
            merge(left, mid, right);
        }
    };

    mergeSortHelper(0, arr.length - 1);

    steps.push({
        array: [...arr],
        highlight: [],
        sorted: Array.from({ length: arr.length }, (_, i) => i),
        comparisons: comparisonsCount,
        swaps: swapsCount
    });

    return steps;
};
