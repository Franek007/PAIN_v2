/**
 * Generuje tabliczkę mnożenia w postaci tabeli HTML.
 * * @author Franciszek Rubinowicz
 * @date 2026-03-17
 * @license MIT
 * * @param {number|string} maxX - ilość kolumn.
 * @param {number|string} maxY - ilość wierszy.
 * @param {number|string} [minX=1] - od czego ma sie zacząć X.
 * @param {number|string} [minY=1] - od czego ma sie zacząć Y.
 * * @returns {string} Zwraca kod HTML tabeli (table, tr, th, td).
 * * @example
 * tabliczka(5, 7); // Generuje tabelę 5x7 od 1
 * @example
 * tabliczka(10, 10, 3, 4); // Generuje tabelę 10x10 od 3 i 4
 */

let inputMaxX, inputMaxY, inputMinX, inputMinY, btnGenerate, resultContainer

const main = () => {
	prepareDOMElements()
	prepareDOMEvents()
}

const prepareDOMElements = () => {
	inputMaxX = document.getElementById('maxX')
	inputMaxY = document.getElementById('maxY')
	inputMinX = document.getElementById('minX')
	inputMinY = document.getElementById('minY')
	btnGenerate = document.getElementById('generateBtn')
	resultContainer = document.getElementById('result')
}

const prepareDOMEvents = () => {
	btnGenerate.addEventListener('click', () => {
		tabliczka(inputMaxX.value, inputMaxY.value, inputMinX.value, inputMinY.value)
	})
}

const tabliczka = (maxX, maxY, minX, minY) => {
	let startX = minX !== '' ? parseInt(minX) : 1
	let startY = minY !== '' ? parseInt(minY) : 1
	let endX = maxX !== '' ? parseInt(maxX) : 10
	let endY = maxY !== '' ? parseInt(maxY) : 10

	if (Math.abs(endX) > 200 || Math.abs(endY) > 200 || Math.abs(startX) > 200 || Math.abs(startY) > 200) {
		alert('Zakres -200 200')
		return ''
	}

	if (startX > endX) {
		;[startX, endX] = [endX, startX]
	}
	if (startY > endY) {
		;[startY, endY] = [endY, startY]
	}
	let table1 = '<table border="1">'

	table1 += '<thead><tr><th>&times;</th>'
	for (let x = startX; x <= endX; x++) {
		table1 += `<th>${x}</th>`
	}
	table1 += '</tr></thead><tbody>'

	for (let y = startY; y <= endY; y++) {
		table1 += '<tr>'
		table1 += `<th>${y}</th>`

		for (let x = startX; x <= endX; x++) {
			table1 += `<td>${x * y}</td>`
		}
		table1 += '</tr>'
	}

	table1 += '</tbody></table>'

	resultContainer.innerHTML = table1

	return table1
}

document.addEventListener('DOMContentLoaded', main)
