import React from 'react';

const StatsDisplay = ({ comparisons, swaps, algorithm, algorithmsInfo }) => {
    return (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            <div className="bg-blue-50 rounded-lg p-4">
                <div className="text-sm text-gray-600">Comparisons</div>
                <div className="text-2xl font-bold text-blue-600">{comparisons}</div>
            </div>
            <div className="bg-green-50 rounded-lg p-4">
                <div className="text-sm text-gray-600">Swaps</div>
                <div className="text-2xl font-bold text-green-600">{swaps}</div>
            </div>
            <div className="bg-purple-50 rounded-lg p-4">
                <div className="text-sm text-gray-600">Time Complexity</div>
                <div className="text-lg font-bold text-purple-600">{algorithmsInfo[algorithm].time}</div>
            </div>
            <div className="bg-orange-50 rounded-lg p-4">
                <div className="text-sm text-gray-600">Space Complexity</div>
                <div className="text-lg font-bold text-orange-600">{algorithmsInfo[algorithm].space}</div>
            </div>
        </div>
    );
};

export default StatsDisplay;
