function knightsMove(start, target) {
    const moves = [ [2,1], [-2,1], [2,-1], [-2,-1], [1,2], [-1,2], [1,-2], [-1,-2] ];
    const isValid = (x, y) => (x >= 0 && x < 8 && y >= 0 && y < 8);
    let queue = [[start,[start]]];
    let visited = new Set([start.toString()]);
    while (queue.length > 0) {
        let [pos, path] = queue.shift();
        let [x, y] = pos;
        if (x === target[0] && y === target[1]) {
            return { path, moves: path.length - 1 };
        }
        for ([newMoveX, newMoveY] of moves) {
            let newX = x + newMoveX;
            let newY = y + newMoveY;
            let newPos = [newX, newY];
            
            if (isValid(newX, newY) && !visited.has(newPos.toString())) {
                visited.add(newPos.toString());
                queue.push([newPos, [...path, newPos]]);
            }
        }
    } 
    return null; 
}

console.log(knightsMove([1,8], [7,0]));