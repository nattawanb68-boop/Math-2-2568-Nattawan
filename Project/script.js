// 1. ข้อมูลที่ระบุไว้เลย (Hardcoded) เพื่อให้เปิดมาแล้วเห็นทันทีเหมือนรูปที่ 1
const transactions = [
    { id: 1, date: '2026-01-19', category: 'เติมน้ำมัน', type: 'expense', amount: 1500 },
    { id: 2, date: '2026-01-18', category: 'KFC', type: 'expense', amount: 200 },
    { id: 3, date: '2026-01-15', category: 'เงินเดือน', type: 'income', amount: 4250 },
    { id: 4, date: '2026-01-10', category: 'ค่ากาแฟ', type: 'expense', amount: 955 }
];

let currentFilter = 'all';

// 2. ฟังก์ชันแสดงผล
function renderTable() {
    const list = document.getElementById('transaction-list');
    list.innerHTML = '';
    
    let income = 0;
    let expense = 0;

    // กรองข้อมูลและแสดงผล
    transactions.forEach(t => {
        const isIncome = t.type === 'income';
        if (isIncome) income += t.amount;
        else expense += t.amount;

        const row = `
            <tr>
                <td>${t.date}</td>
                <td>${t.category}</td>
                <td class="${isIncome ? 'row-income' : 'row-expense'}">${isIncome ? 'รายรับ' : 'รายจ่าย'}</td>
                <td class="${isIncome ? 'row-income' : 'row-expense'}">${t.amount.toLocaleString()}</td>
                <td><button disabled style="opacity: 0.5;">ลบ</button></td>
            </tr>
        `;
        list.innerHTML += row;
    });

    // อัปเดตตัวเลขสรุปยอด
    document.getElementById('total-income').innerText = income.toLocaleString();
    document.getElementById('total-expense').innerText = expense.toLocaleString();
    document.getElementById('balance').innerText = (income - expense).toLocaleString();
}

// สั่งให้ทำงานทันทีเมื่อโหลดหน้าเว็บ
renderTable();