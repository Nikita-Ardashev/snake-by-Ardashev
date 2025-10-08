const canvas = document.getElementById('canvas') as HTMLCanvasElement;
const ctx = canvas.getContext('2d');

if (ctx === null) throw new Error('Не удалось получить контекст холста');

// Отвечает за кол-во клеток в длину и ширину
const DEFAULT_CELLS_ROW = 20;
// Размеры холста
const CANVAS_SIZE = 800;
// Размеры клетки
const DEFAULT_CELL_SIZE = CANVAS_SIZE / DEFAULT_CELLS_ROW;

canvas.width = CANVAS_SIZE;
canvas.height = CANVAS_SIZE;

const drawGrid = async (isHorizontal = false) => {
	ctx.strokeStyle = 'black';
	ctx.lineWidth = 1;
	for (let i = 0; i < DEFAULT_CELL_SIZE; i++) {
		ctx.beginPath();
		if (isHorizontal) {
			ctx.lineTo(0, DEFAULT_CELL_SIZE * i);
			ctx.lineTo(CANVAS_SIZE, DEFAULT_CELL_SIZE * i);
		} else {
			ctx.lineTo(DEFAULT_CELL_SIZE * i, 0);
			ctx.lineTo(DEFAULT_CELL_SIZE * i, CANVAS_SIZE);
		}
		ctx.stroke();
		ctx.closePath();
	}
};

const getPositionOnGrid = (cellX: number, cellY: number) => {
	const position = { x: 0, y: 0 };
	position.x = cellX * DEFAULT_CELL_SIZE;
	position.y = cellY * DEFAULT_CELL_SIZE;
	return position;
};

const getPositionCellOnGrid = (x: number, y: number) => {
	const cellX = Math.floor(x / DEFAULT_CELL_SIZE) + 1;
	const cellY = Math.floor(y / DEFAULT_CELL_SIZE) + 1;
	return { cellX, cellY };
};

const getRandomCellPosition = () => {
	const cellX = Math.floor(Math.random() * DEFAULT_CELLS_ROW);
	const cellY = Math.floor(Math.random() * DEFAULT_CELLS_ROW);
	return {
		cellX: Math.min(10, Math.max(1, cellX)),
		cellY: Math.min(10, Math.max(1, cellY)),
	};
};

type TMoveSide = 'top' | 'right' | 'bottom' | 'left';

interface IPositionOnCell {
	cellX: number;
	cellY: number;
}

interface IPosition {
	x: number;
	y: number;
}

interface ISnakeCell extends IPosition {
	width: number;
	height: number;
	move: TMoveSide;
	isHead: boolean;
}

const snake: ISnakeCell[] = [];

let moveToSide: TMoveSide = 'top';

const takeStartMove = (cellY: number) => {
	if (cellY < 5) moveToSide = 'bottom';
	if (cellY > 5) moveToSide = 'top';
};

const handlerKeyboard = (e: KeyboardEvent) => {
	if (e.key === 'ArrowUp' && moveToSide !== 'bottom') moveToSide = 'top';
	if (e.key === 'ArrowDown' && moveToSide !== 'top') moveToSide = 'bottom';
	if (e.key === 'ArrowLeft' && moveToSide !== 'right') moveToSide = 'left';
	if (e.key === 'ArrowRight' && moveToSide !== 'left') moveToSide = 'right';
};

window.onkeydown = handlerKeyboard;

const snakeSpawn = () => {
	const { cellX, cellY } = getRandomCellPosition();
	takeStartMove(cellY);

	const { x, y } = getPositionOnGrid(cellX, cellY);

	const cell: ISnakeCell = {
		x: x + 2,
		y: y + 2,
		width: DEFAULT_CELL_SIZE - 4,
		height: DEFAULT_CELL_SIZE - 4,
		move: moveToSide,
		isHead: true,
	};

	snake.push(cell);

	ctx.fillStyle = 'green';
	ctx.beginPath();
	ctx.rect(cell.x, cell.y, cell.width, cell.height);
	ctx.fill();
	ctx.closePath();
	snakeMove();
};
interface ICalcPositionForTakeSide {
	x: number;
	y: number;
	addX: number;
	addY: number;
}

const calcPositionForTakeSide = (props: ICalcPositionForTakeSide) => {
	return { x: props.x + props.addX, y: props.y + props.addY };
};

const takeSide: Record<TMoveSide, (props: IPosition) => IPosition> = {
	top: (props) =>
		calcPositionForTakeSide({
			...props,
			addX: 0,
			addY: -(CANVAS_SIZE / DEFAULT_CELLS_ROW),
		}),
	right: (props) =>
		calcPositionForTakeSide({
			...props,
			addX: CANVAS_SIZE / DEFAULT_CELLS_ROW,
			addY: 0,
		}),
	bottom: (props) =>
		calcPositionForTakeSide({
			...props,
			addX: 0,
			addY: CANVAS_SIZE / DEFAULT_CELLS_ROW,
		}),
	left: (props) =>
		calcPositionForTakeSide({
			...props,
			addX: -(CANVAS_SIZE / DEFAULT_CELLS_ROW),
			addY: 0,
		}),
};

interface IRenderSnake extends ISnakeCell {
	isNewTailCell?: boolean;
}

const renderSnake = (props: IRenderSnake) => {
	const newPosition = takeSide[moveToSide]({ x: props.x, y: props.y });
	ctx.fillStyle = 'green';
	ctx.beginPath();
	if (props.isNewTailCell) {
		snake.unshift({
			width: props.width,
			height: props.height,
			move: props.move,
			isHead: false,
			x: props.x,
			y: props.y,
		});
		ctx.rect(props.x, props.y, props.width, props.width);
	} else {
		snake.push({
			width: props.width,
			height: props.height,
			move: props.move,
			isHead: props.isHead,
			...newPosition,
		});
		ctx.rect(newPosition.x, newPosition.y, props.width, props.width);
	}

	ctx.fill();
	ctx.closePath();
};

const snakeMove = () => {
	const interval = setInterval(() => {
		const tailCell = snake.shift()!;
		const headCell = snake[snake.length - 1] ?? tailCell;
		headCell.isHead = false;
		ctx.clearRect(tailCell.x, tailCell.y, tailCell.width, tailCell.height);
		renderSnake({
			x: headCell.x,
			y: headCell.y,
			width: tailCell.width,
			height: tailCell.width,
			move: moveToSide,
			isHead: true,
		});

		const newHeadCell = snake[snake.length - 1];

		const crash = snake.some((s) => {
			const head = getPositionCellOnGrid(newHeadCell.x, newHeadCell.y);
			const current = getPositionCellOnGrid(s.x, s.y);
			const is =
				!s.isHead && current.cellX === head.cellX && current.cellY === head.cellY;
			return is;
		});
		if (
			newHeadCell.x < 0 ||
			newHeadCell.y < 0 ||
			newHeadCell.x > CANVAS_SIZE ||
			newHeadCell.y > CANVAS_SIZE ||
			crash
		) {
			clearInterval(interval);
			alert('Вы проиграли!');
		}

		const headSnakePosition = getPositionCellOnGrid(newHeadCell.x, newHeadCell.y);
		if (
			headSnakePosition.cellX === activeApplePosition.cellX &&
			headSnakePosition.cellY === activeApplePosition.cellY
		) {
			renderSnake({
				x: tailCell.x,
				y: tailCell.y,
				width: tailCell.width,
				height: tailCell.width,
				move: moveToSide,
				isNewTailCell: true,
				isHead: false,
			});
			randomApple();
		}
	}, 200);
};

const checkPlaceApple = (cellPosition: IPositionOnCell) => {
	return snake.some((s) => {
		const snakePosCell = getPositionCellOnGrid(s.x, s.y);
		return (
			snakePosCell.cellX === cellPosition.cellX &&
			snakePosCell.cellY === cellPosition.cellY
		);
	});
};

let activeApplePosition: IPositionOnCell = { cellX: 0, cellY: 0 };
const randomApple = () => {
	let cellPosition = getRandomCellPosition();
	let isHavePlace = checkPlaceApple(cellPosition);
	while (isHavePlace) {
		cellPosition = getRandomCellPosition();
		isHavePlace = checkPlaceApple(cellPosition);
	}
	const { cellX, cellY } = cellPosition;

	activeApplePosition = { cellX, cellY };

	const { x, y } = getPositionOnGrid(cellX, cellY);

	const img = new Image(-DEFAULT_CELL_SIZE, -DEFAULT_CELL_SIZE);
	img.src = './apple.svg';
	img.onload = () => {
		ctx.beginPath();
		ctx.drawImage(img, x, y, -DEFAULT_CELL_SIZE, -DEFAULT_CELL_SIZE);
		ctx.closePath();
	};
};

const startGame = async () => {
	await Promise.all([drawGrid(), drawGrid(true)]);
	snakeSpawn();
	randomApple();
};

startGame();
