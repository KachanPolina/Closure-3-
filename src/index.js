'use strict';
function createFilter(callback) {
	return function (arr) {
		let result = [];
		for (let i = 0; i < arr.length; i++) {
			if (callback(arr[i])) {
				result.push(arr[i]);
			}
		}
		return result;
	};
}

const arr = [1, 2, 5, 7, 10, 74, 134, -5, -24];

const getEvenNumbers = createFilter((el) => el % 2 === 0);
console.log(getEvenNumbers(arr));

const getGreateTenNumbers = createFilter((el) => el > 10);
console.log(getGreateTenNumbers(arr));