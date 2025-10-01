// 今日の日付
const today = new Date();
let currentYear = today.getFullYear();
let currentMonth = today.getMonth();
const todayStr = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;

// カレンダー tbody
const tbody = document.querySelector("#calendar tbody");

// モーダル要素
const modal = document.getElementById("modal");
const eventTitle = document.getElementById("eventTitle");
const eventDate = document.getElementById("eventDate");
const eventImage = document.getElementById("eventImage");
const closeBtn = document.getElementById("close");

closeBtn.onclick = () => modal.style.display = "none";
window.onclick = e => { if (e.target === modal) modal.style.display = "none"; };
const events = {
    "2025-08-22": { name: "付き合った日", img: "hangyodon.png" },
    "2025-09-22": { name: "１ヶ月記念日", img: "hangyodon.png" },
    "2025-10-22": { name: "2ヶ月記念日", img: "hangyodon.png" },
    "2025-10-31": { name: "ハロウィン", img: "halloween.png" },
    "2025-12-25": { name: "クリスマス", img: "Santa.jpeg" },
    "2026-01-01": { name: "新年", img: "newyear.png" },
    "2026-02-16": { name: "莉音誕生日", img: "opantyu.webp" }
};

// カレンダー生成関数
function generateCalendar(year, month) {
    tbody.innerHTML = "";
    let tr = document.createElement("tr");
    let dayCount = 0;

    // 月ラベル
    const monthLabel = document.getElementById("monthLabel");
    monthLabel.textContent = `${year}年 ${month + 1}月`;

    const firstDay = new Date(year, month, 1).getDay();
    const lastDate = new Date(year, month + 1, 0).getDate();

    // 空白セル
    for (let i = 0; i < firstDay; i++) {
        tr.appendChild(document.createElement("td"));
        dayCount++;
    }

    // 日付セル
    for (let d = 1; d <= lastDate; d++) {
        const td = document.createElement("td");
        const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
        td.textContent = d;

        // 土日色分け
        const weekday = new Date(year, month, d).getDay();
        if (weekday === 0) td.classList.add("sunday");
        if (weekday === 6) td.classList.add("saturday");

        // イベント判定
        if (events[dateStr]) {
            td.classList.add("event");
            td.title = events[dateStr].name;

            td.addEventListener("click", () => {
                eventTitle.textContent = events[dateStr].name;
                eventDate.textContent = dateStr;
                if (events[dateStr].img) {
                    eventImage.src = events[dateStr].img;
                    eventImage.style.display = "block";
                } else {
                    eventImage.style.display = "none";
                }
                modal.style.display = "flex";
            });
        }

        tr.appendChild(td);
        dayCount++;

        if (dateStr === todayStr) {
            td.classList.add("today"); // CSSで色付け用クラス
        }

        if (dayCount % 7 === 0) {
            tbody.appendChild(tr);
            tr = document.createElement("tr");
        }
    }

    // 残りの空白セル
    if (dayCount % 7 !== 0) {
        for (let i = dayCount % 7; i < 7; i++) {
            tr.appendChild(document.createElement("td"));
        }
        tbody.appendChild(tr);
    }
}

// 月切替ボタン
document.getElementById("prevMonth").addEventListener("click", () => {
    currentMonth--;
    if (currentMonth < 0) {
        currentMonth = 11;
        currentYear--;
    }
    generateCalendar(currentYear, currentMonth);
});

document.getElementById("nextMonth").addEventListener("click", () => {
    currentMonth++;
    if (currentMonth > 11) {
        currentMonth = 0;
        currentYear++;
    }
    generateCalendar(currentYear, currentMonth);
});

// 初回表示
generateCalendar(currentYear, currentMonth);