function generateRandomEmail() {
    const timestamp = Date.now();
    return `testuser${timestamp}@mail.com`;
}

module.exports = { generateRandomEmail };