// ฟังก์ชันสำหรับตรวจสอบรหัส
function checkCode() {
    // 1. กำหนดรหัสที่ถูกต้อง
    const correctCode = "10122025";
    
    // 2. รับค่าที่ผู้ใช้ป้อนจากช่อง input
    const userInput = document.getElementById("codeInput").value;
    
    // 3. รับองค์ประกอบ (element) ที่จะใช้แสดงข้อความ
    const messageElement = document.getElementById("message");

    // 4. ตรวจสอบเงื่อนไข
    if (userInput === correctCode) {
        // เงื่อนไขเป็นจริง (รหัสถูกต้อง)
        messageElement.textContent = "✅ รหัสถูกต้อง! กำลังเปลี่ยนหน้าเว็บ...";
        
        // *การดำเนินการ: เปลี่ยนไปยังหน้าเว็บถัดไป*
        // แทนที่ 'next_page.html' ด้วย URL ของหน้าเว็บที่คุณต้องการให้ไป
        window.location.href = "index/cake.html"; // ตัวอย่าง: ไปที่หน้า 'next_page.html'
        
    } else {
        // เงื่อนไขเป็นเท็จ (รหัสผิด)
        messageElement.textContent = "❌ รหัสผิด";
        
        // ทางเลือก: ล้างค่าในช่อง input ให้ผู้ใช้ป้อนใหม่
        document.getElementById("codeInput").value = "";
    }
}