function ipv4Parser(ipAddress, subnetMask) {
    const ipParts = ipAddress.split('.').map(Number);
    const maskParts = subnetMask.split('.').map(Number);
    
    const networkAddress = [];
    const hostIdentifier = [];
    
    for (let i = 0; i < 4; i++) {
        networkAddress.push(ipParts[i] & maskParts[i]);
        hostIdentifier.push(ipParts[i] & (~maskParts[i] & 0xFF));
    }
    
    return [networkAddress.join('.'), hostIdentifier.join('.')];
}