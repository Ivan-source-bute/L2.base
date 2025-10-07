function primeFactors(n) {
    let result = "";
    let current = n;
    let factor = 2;
    
    while (current > 1) {
        let count = 0;
        while (current % factor === 0) {
            count++;
            current = current / factor;
        }
        
        if (count > 0) {
            if (count === 1) {
                result += "(" + factor + ")";
            } else {
                result += "(" + factor + "**" + count + ")";
            }
        }
        
        factor++;

        if (factor * factor > current) {
            if (current > 1) {
                result += "(" + current + ")";
                break;
            }
        }
    }
    
    return result;
}