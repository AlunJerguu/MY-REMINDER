const testButton = document.getElementById('testButton');
const statusMessage = document.getElementById('status');
testButton.addEventListener('click', function () {
    statusMessage.textContent = '✓ ระบบทำงานปกติ พร้อมเริ่มพัฒนา!';
});
console.log('MY-REMINDER V1.0 is running');
