import styles from './app.module.css';
import {useState} from "react";

export const App = () => {

		const [operand1, setOperand1] = useState('');
		const [operand2, setOperand2] = useState('');
		const [operator, setOperator] = useState('');
		const [isResult, setIsResult] = useState(false);

		const NUMS = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'];

		const handleNumberClick = (number) => {
			if (isResult) {
				setOperand1(number);
				setOperand2('')
				setOperator('');
				setIsResult(false);
			} else if (!operator) {
				setOperand1(prev => prev + number);
			} else {
				setOperand2(prev => prev + number);
			}
		}

		const handleOperationClick = (oper) => {
			if (oper === 'C') {
				setOperand1('');
				setOperand2('')
				setOperator('');
				setIsResult(false);
			} else if (oper === '=') {
				if (operand1 && operator && operand2) {
					const num1 = parseInt(operand1);
					const num2 = parseInt(operand2);
					let result = 0;

					if (operator === '+') {
						result = num1 + num2;
					} else if (operator === '-') {
						result = num1 - num2;
					}

					setOperand1(result.toString());
					setOperator('');
					setOperand2('');
					setIsResult(true);
				}
			} else {
				if (operand1) {
					setOperator(oper);
					setIsResult(false);
				}
			}
		}

		const displayValue = operand1 + operator + operand2;

		return (
			<div className={styles.calculator}>
				<div className={`${styles.display} ${isResult ? styles.result : ''}`}>
					{displayValue || '0'}
				</div>
				<div className={styles.buttons}>
					{NUMS.map((number) => (
						<button
							key={number}
							className={styles.button}
							onClick={() => handleNumberClick(number)}
						>
							{number}
						</button>
					))}
					<button className={styles.operator} onClick={() => handleOperationClick('+')}>+</button>
					<button className={styles.operator} onClick={() => handleOperationClick('-')}>-</button>
					<button className={styles.equals} onClick={() => handleOperationClick('=')}>=</button>
					<button className={styles.clear} onClick={() => handleOperationClick('C')}>C</button>
				</div>
			</div>
		)
	}
;







