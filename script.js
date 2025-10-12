var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
var _this = this;
var canvas = document.getElementById('canvas');
var ctx = canvas.getContext('2d');
if (ctx === null)
    throw new Error('Не удалось получить контекст холста');
// Отвечает за кол-во клеток в длину и ширину
var DEFAULT_CELLS_ROW = 20;
// Размеры холста
var CANVAS_SIZE = 800;
// Размеры клетки
var DEFAULT_CELL_SIZE = CANVAS_SIZE / DEFAULT_CELLS_ROW;
canvas.width = CANVAS_SIZE;
canvas.height = CANVAS_SIZE;
var drawGrid = function () {
    var args_1 = [];
    for (var _i = 0; _i < arguments.length; _i++) {
        args_1[_i] = arguments[_i];
    }
    return __awaiter(_this, __spreadArray([], args_1, true), void 0, function (isHorizontal) {
        var i;
        if (isHorizontal === void 0) { isHorizontal = false; }
        return __generator(this, function (_a) {
            ctx.strokeStyle = 'black';
            ctx.lineWidth = 1;
            for (i = 0; i < DEFAULT_CELL_SIZE; i++) {
                ctx.beginPath();
                if (isHorizontal) {
                    ctx.lineTo(0, DEFAULT_CELL_SIZE * i);
                    ctx.lineTo(CANVAS_SIZE, DEFAULT_CELL_SIZE * i);
                }
                else {
                    ctx.lineTo(DEFAULT_CELL_SIZE * i, 0);
                    ctx.lineTo(DEFAULT_CELL_SIZE * i, CANVAS_SIZE);
                }
                ctx.stroke();
                ctx.closePath();
            }
            return [2 /*return*/];
        });
    });
};
var getPositionOnGrid = function (cellX, cellY) {
    var position = { x: 0, y: 0 };
    position.x = cellX * DEFAULT_CELL_SIZE;
    position.y = cellY * DEFAULT_CELL_SIZE;
    return position;
};
var getPositionCellOnGrid = function (x, y) {
    var cellX = Math.floor(x / DEFAULT_CELL_SIZE) + 1;
    var cellY = Math.floor(y / DEFAULT_CELL_SIZE) + 1;
    return { cellX: cellX, cellY: cellY };
};
var getRandomCellPosition = function () {
    var cellX = Math.floor(Math.random() * DEFAULT_CELLS_ROW);
    var cellY = Math.floor(Math.random() * DEFAULT_CELLS_ROW);
    return {
        cellX: Math.min(10, Math.max(1, cellX)),
        cellY: Math.min(10, Math.max(1, cellY)),
    };
};
var snake = [];
var moveToSide = 'top';
var takeStartMove = function (cellY) {
    if (cellY < 5)
        moveToSide = 'bottom';
    if (cellY > 5)
        moveToSide = 'top';
};
var handlerKeyboard = function (e) {
    if (e.key === 'ArrowUp' && moveToSide !== 'bottom')
        moveToSide = 'top';
    if (e.key === 'ArrowDown' && moveToSide !== 'top')
        moveToSide = 'bottom';
    if (e.key === 'ArrowLeft' && moveToSide !== 'right')
        moveToSide = 'left';
    if (e.key === 'ArrowRight' && moveToSide !== 'left')
        moveToSide = 'right';
};
window.onkeydown = handlerKeyboard;
var snakeSpawn = function () {
    var _a = getRandomCellPosition(), cellX = _a.cellX, cellY = _a.cellY;
    takeStartMove(cellY);
    var _b = getPositionOnGrid(cellX, cellY), x = _b.x, y = _b.y;
    var cell = {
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
var calcPositionForTakeSide = function (props) {
    return { x: props.x + props.addX, y: props.y + props.addY };
};
var takeSide = {
    top: function (props) {
        return calcPositionForTakeSide(__assign(__assign({}, props), { addX: 0, addY: -(CANVAS_SIZE / DEFAULT_CELLS_ROW) }));
    },
    right: function (props) {
        return calcPositionForTakeSide(__assign(__assign({}, props), { addX: CANVAS_SIZE / DEFAULT_CELLS_ROW, addY: 0 }));
    },
    bottom: function (props) {
        return calcPositionForTakeSide(__assign(__assign({}, props), { addX: 0, addY: CANVAS_SIZE / DEFAULT_CELLS_ROW }));
    },
    left: function (props) {
        return calcPositionForTakeSide(__assign(__assign({}, props), { addX: -(CANVAS_SIZE / DEFAULT_CELLS_ROW), addY: 0 }));
    },
};
var renderSnake = function (props) {
    var newPosition = takeSide[moveToSide]({ x: props.x, y: props.y });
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
    }
    else {
        snake.push(__assign({ width: props.width, height: props.height, move: props.move, isHead: props.isHead }, newPosition));
        ctx.rect(newPosition.x, newPosition.y, props.width, props.width);
    }
    ctx.fill();
    ctx.closePath();
};
var snakeMove = function () {
    var interval = setInterval(function () {
        var _a;
        var tailCell = snake.shift();
        var headCell = (_a = snake[snake.length - 1]) !== null && _a !== void 0 ? _a : tailCell;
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
        var newHeadCell = snake[snake.length - 1];
        var crash = snake.some(function (s) {
            var head = getPositionCellOnGrid(newHeadCell.x, newHeadCell.y);
            var current = getPositionCellOnGrid(s.x, s.y);
            var is = !s.isHead && current.cellX === head.cellX && current.cellY === head.cellY;
            return is;
        });
        if (newHeadCell.x < 0 ||
            newHeadCell.y < 0 ||
            newHeadCell.x > CANVAS_SIZE ||
            newHeadCell.y > CANVAS_SIZE ||
            crash) {
            clearInterval(interval);
            alert('Вы проиграли!');
        }
        var headSnakePosition = getPositionCellOnGrid(newHeadCell.x, newHeadCell.y);
        if (headSnakePosition.cellX === activeApplePosition.cellX &&
            headSnakePosition.cellY === activeApplePosition.cellY) {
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
var checkPlaceApple = function (cellPosition) {
    return snake.some(function (s) {
        var snakePosCell = getPositionCellOnGrid(s.x, s.y);
        return (snakePosCell.cellX === cellPosition.cellX &&
            snakePosCell.cellY === cellPosition.cellY);
    });
};
var activeApplePosition = { cellX: 0, cellY: 0 };
var randomApple = function () {
    var cellPosition = getRandomCellPosition();
    var isHavePlace = checkPlaceApple(cellPosition);
    while (isHavePlace) {
        cellPosition = getRandomCellPosition();
        isHavePlace = checkPlaceApple(cellPosition);
    }
    var cellX = cellPosition.cellX, cellY = cellPosition.cellY;
    activeApplePosition = { cellX: cellX, cellY: cellY };
    var _a = getPositionOnGrid(cellX, cellY), x = _a.x, y = _a.y;
    var img = new Image(-DEFAULT_CELL_SIZE, -DEFAULT_CELL_SIZE);
    img.src = './apple.svg';
    img.onload = function () {
        ctx.beginPath();
        ctx.drawImage(img, x, y, -DEFAULT_CELL_SIZE, -DEFAULT_CELL_SIZE);
        ctx.closePath();
    };
};
var startGame = function () { return __awaiter(_this, void 0, void 0, function () {
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0: return [4 /*yield*/, Promise.all([drawGrid(), drawGrid(true)])];
            case 1:
                _a.sent();
                snakeSpawn();
                randomApple();
                return [2 /*return*/];
        }
    });
}); };
startGame();
