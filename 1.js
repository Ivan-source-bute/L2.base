function hasTwoCubeSums(number) {
    const foundPairs = new Set();
    const maxValue = Math.floor(Math.pow(number, 1/3)) + 3;
    
    for (let first = 1; first < maxValue; first++) {
        const firstCube = first * first * first;
        if (firstCube > number) continue;
        
        const remaining = number - firstCube;
        if (remaining <= 0) continue;
        
        const secondApprox = Math.round(Math.pow(remaining, 1/3));
        const secondCube = secondApprox * secondApprox * secondApprox;
        
        if (secondCube === remaining && secondApprox > 0 && first !== secondApprox) {
            const pair = [Math.min(first, secondApprox), Math.max(first, secondApprox)].join(',');
            
            if (!foundPairs.has(pair)) {
                foundPairs.add(pair);
                if (foundPairs.size >= 2) {
                    return true;
                }
            }
        }
    }
    
    return false;
}