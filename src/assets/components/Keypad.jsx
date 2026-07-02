import Button from './Button'
import styles from './Keypad.module.css'

function Keypad({
	onDigit,
	onDecimal,
	onOperator,
	onDelete,
	onReset,
	onEquals,
}) {
	return (
		<div className={styles.keypad}>
			<div className={styles.row}>
				<Button label='7' onClick={() => onDigit('7')} />
				<Button label='8' onClick={() => onDigit('8')} />
				<Button label='9' onClick={() => onDigit('9')} />
				<Button label='DEL' variant='secondary' onClick={onDelete} />
			</div>

			<div className={styles.row}>
				<Button label='4' onClick={() => onDigit('4')} />
				<Button label='5' onClick={() => onDigit('5')} />
				<Button label='6' onClick={() => onDigit('6')} />
				<Button label='+' onClick={() => onOperator('+')} />
			</div>

			<div className={styles.row}>
				<Button label='1' onClick={() => onDigit('1')} />
				<Button label='2' onClick={() => onDigit('2')} />
				<Button label='3' onClick={() => onDigit('3')} />
				<Button label='-' onClick={() => onOperator('-')} />
			</div>

			<div className={styles.row}>
				<Button label='.' onClick={onDecimal} />
				<Button label='0' onClick={() => onDigit('0')} />
				<Button label='/' onClick={() => onOperator('/')} />
				<Button label='x' onClick={() => onOperator('x')} />
			</div>

			<div className={styles.row}>
				<Button label='RESET' variant='secondary' wide onClick={onReset} />
				<Button label='=' variant='equals' wide onClick={onEquals} />
			</div>
		</div>
	)
}

export default Keypad
