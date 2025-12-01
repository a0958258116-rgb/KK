let startTime = null;      // 進入選位頁的時間
let countdownTimer = null; // 倒數用的 setInterval

const step1 = document.getElementById("step1");
const step2 = document.getElementById("step2");

const countInput = document.getElementById("count-input");
const startCountBtn = document.getElementById("start-count-btn");
const countDisplay = document.getElementById("count-display");
const goSeatBtn = document.getElementById("go-seat-btn");

const nextBtn = document.getElementById("next-btn");
const agreeCheckbox = document.getElementById("agree");
const timeResultDiv = document.getElementById("time-result");

// ------------------
// 「開始倒數計時」按鈕
// ------------------
startCountBtn.addEventListener("click", function () {
    let seconds = parseInt(countInput.value, 10);
    if (isNaN(seconds) || seconds <= 0) {
        seconds = 10; // 預設 10 秒
    }

    // 避免重複計時
    if (countdownTimer) {
        clearInterval(countdownTimer);
    }
    startCountBtn.disabled = true;
    countInput.disabled = true;

    let remaining = seconds;
    countDisplay.textContent = `倒數中：${remaining} 秒`;

    countdownTimer = setInterval(() => {
        remaining--;
        if (remaining > 0) {
            countDisplay.textContent = `倒數中：${remaining} 秒`;
        } else {
            clearInterval(countdownTimer);
            countdownTimer = null;
            countDisplay.textContent = "倒數結束，可以開始選位。";
            goSeatBtn.disabled = false; // 可以按「開始選位」
        }
    }, 1000);
});

// ------------------
// 「開始選位」→ 切到第二頁 & 開始計時
// ------------------
goSeatBtn.addEventListener("click", function () {
    step1.classList.add("hidden");
    step2.classList.remove("hidden");

    // 記錄進入選位頁的時間
    startTime = performance.now();
    timeResultDiv.textContent = "";
});

// ------------------
// 票數加減按鈕
// ------------------
const ticketRows = document.querySelectorAll(".ticket-row");

ticketRows.forEach(row => {
    const minusBtn = row.querySelector(".qty-btn.minus");
    const plusBtn = row.querySelector(".qty-btn.plus");
    const qtySpan = row.querySelector(".qty-value");

    minusBtn.addEventListener("click", function () {
        let current = parseInt(qtySpan.textContent, 10);
        if (current > 0) {
            qtySpan.textContent = current - 1;
        }
    });

    plusBtn.addEventListener("click", function () {
        let current = parseInt(qtySpan.textContent, 10);
        if (current < 10) { // 最多 10 張，想改再自己調
            qtySpan.textContent = current + 1;
        }
    });
});

// ------------------
// 「下一步」→ 檢查 + 顯示用時
// ------------------
nextBtn.addEventListener("click", function () {
    let totalQty = 0;
    document.querySelectorAll(".qty-value").forEach(span => {
        totalQty += parseInt(span.textContent, 10);
    });

    if (totalQty === 0) {
        alert("請至少選擇 1 張票。");
        return;
    }

    if (!agreeCheckbox.checked) {
        alert("請勾選『我已確認以上票種與張數選擇無誤』。");
        return;
    }

    const endTime = performance.now();
    const diffSec = ((endTime - startTime) / 1000).toFixed(2);

    timeResultDiv.textContent = `完成選位流程花了：${diffSec} 秒`;
});
