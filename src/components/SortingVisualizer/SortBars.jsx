import React from 'react';

const SortBars = ({ array, highlightIndices, sortedIndices }) => {
    const maxValue = Math.max(...array);

    const getBarColor = (index) => {
        if (sortedIndices.includes(index)) return 'bg-green-500';
        if (highlightIndices.includes(index)) return 'bg-red-500';
        return 'bg-blue-500';
    };

    return (
        <div className="bg-white rounded-2xl mt-6 shadow-xl p-6" style={{ minHeight: '500px' }}>
            <div className="flex items-end justify-center gap-1 h-96">
                {array.map((value, index) => (
                    <div
                        key={index}
                        className={`transition-all duration-100 ${getBarColor(index)} rounded-t-sm relative flex items-end justify-center`}
                        style={{
                            height: `${(value / maxValue) * 100}%`,
                            width: `${Math.max(100 / array.length - 1, 2)}%`,
                        }}
                        title={`Value: ${value}`}
                    >
                        {array.length <= 50 && (
                            <span className="text-xs font-semibold text-white pb-1">
                                {value}
                            </span>
                        )}
                    </div>
                ))}
            </div>

            <div className="flex justify-center gap-8 mt-6 text-sm">
                <div className="flex items-center gap-2">
                    <div className="w-4 h-4 bg-blue-500 rounded"></div>
                    <span className="text-gray-600">Unsorted</span>
                </div>
                <div className="flex items-center gap-2">
                    <div className="w-4 h-4 bg-red-500 rounded"></div>
                    <span className="text-gray-600">Comparing</span>
                </div>
                <div className="flex items-center gap-2">
                    <div className="w-4 h-4 bg-green-500 rounded"></div>
                    <span className="text-gray-600">Sorted</span>
                </div>
            </div>
        </div>
    );
};

export default SortBars;
