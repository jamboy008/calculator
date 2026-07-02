import { useState } from 'react'
import Header from './Header'
import Display from './Display'
import Keypad from './Keypad'
import styles from './Calculator.module.css'

// Ikkita son ustida amal bajaradi
function calculate(a, b, operator) {
	switch (operator) {
		case '+':
			return a + b
		case '-':
			return a - b
		case 'x':
			return a * b
		case '/':
			return b === 0 ? NaN : a / b
		default:
			return b
	}
}

// Ekranda ko'rsatish uchun sonni minglik ajratkichlar bilan formatlaydi
function formatDisplay(value) {
	if (value === 'Xato') return value

	const [integerPart, decimalPart] = value.split('.')
	const formattedInteger = Number(integerPart).toLocaleString('en-US')

	return decimalPart !== undefined
		? `${formattedInteger}.${decimalPart}`
		: formattedInteger
}

function Calculator() {
	const [display, setDisplay] = useState('0')
	const [firstOperand, setFirstOperand] = useState(null)
	const [operator, setOperator] = useState(null)
	const [waitingForSecond, setWaitingForSecond] = useState(false)

	const handleDigit = digit => {
		if (waitingForSecond) {
			setDisplay(digit)
			setWaitingForSecond(false)
			return
		}
		setDisplay(display === '0' ? digit : display + digit)
	}

	const handleDecimal = () => {
		if (waitingForSecond) {
			setDisplay('0.')
			setWaitingForSecond(false)
			return
		}
		if (!display.includes('.')) {
			setDisplay(display + '.')
		}
	}

	const handleOperator = nextOperator => {
		const inputValue = parseFloat(display)

		if (operator && waitingForSecond) {
			setOperator(nextOperator)
			return
		}

		if (firstOperand === null) {
			setFirstOperand(inputValue)
		} else if (operator) {
			const result = calculate(firstOperand, inputValue, operator)
			setFirstOperand(result)
			setDisplay(Number.isNaN(result) ? 'Xato' : String(result))
		}

		setWaitingForSecond(true)
		setOperator(nextOperator)
	}

	const handleEquals = () => {
		if (operator === null || waitingForSecond) return

		const inputValue = parseFloat(display)
		const result = calculate(firstOperand, inputValue, operator)

		setDisplay(Number.isNaN(result) ? 'Xato' : String(result))
		setFirstOperand(null)
		setOperator(null)
		setWaitingForSecond(false)
	}

	const handleDelete = () => {
		if (waitingForSecond) return
		setDisplay(display.length > 1 ? display.slice(0, -1) : '0')
	}

	const handleReset = () => {
		setDisplay('0')
		setFirstOperand(null)
		setOperator(null)
		setWaitingForSecond(false)
	}

	return (
		<div className={styles.card}>
			<Header />
			<Display value={formatDisplay(display)} />
			<Keypad
				onDigit={handleDigit}
				onDecimal={handleDecimal}
				onOperator={handleOperator}
				onDelete={handleDelete}
				onReset={handleReset}
				onEquals={handleEquals}
			/>
		</div>
	)
}

export default Calculator
