function calcSeveranceAndUnemployment(avgWage, years, months = 0, insuredSalary = 45800, dependents = 0, unusedLeaveDays = 0) {
  const wage = Math.max(0, Number(avgWage) || 0);
  const yrs = Math.max(0, Number(years) || 0) + Math.max(0, Number(months) || 0) / 12;
  const severanceMonths = Math.min(6, Math.round(yrs * 0.5 * 10000) / 10000);
  const severancePay = Math.round(wage * severanceMonths);

  const cappedInsured = Math.min(45800, Math.max(0, Number(insuredSalary) || 0));
  const depCount = Math.min(2, Math.max(0, Math.floor(Number(dependents) || 0)));
  const unemploymentRate = 0.6 + depCount * 0.1;
  const monthlyUnemployment = Math.round(cappedInsured * unemploymentRate);
  const sixMonthUnemployment = monthlyUnemployment * 6;

  const leaveDays = Math.max(0, Number(unusedLeaveDays) || 0);
  const unusedLeavePay = Math.round((wage / 30) * leaveDays);

  const immediateTotal = severancePay + unusedLeavePay;
  const grandTotal6M = immediateTotal + sixMonthUnemployment;

  return {
    severanceMonths,
    severancePay,
    unemploymentRatePct: Math.round(unemploymentRate * 100),
    monthlyUnemployment,
    sixMonthUnemployment,
    unusedLeavePay,
    immediateTotal,
    grandTotal6M,
  };
}

if (typeof document !== "undefined") {
  const ids = ["avgWage", "yearsInput", "monthsInput", "insuredSalary", "dependents", "unusedLeave"];
  function render() {
    const [w, y, m, ins, dep, lv] = ids.map((id) => document.getElementById(id).value);
    const res = calcSeveranceAndUnemployment(w, y, m, ins, dep, lv);
    document.getElementById("sevPayEl").textContent = `NT$ ${res.severancePay.toLocaleString()}`;
    document.getElementById("sevMonthsEl").textContent = `${res.severanceMonths} 個月`;
    document.getElementById("leavePayEl").textContent = `NT$ ${res.unusedLeavePay.toLocaleString()}`;
    document.getElementById("unempMonthEl").textContent = `NT$ ${res.monthlyUnemployment.toLocaleString()} (${res.unemploymentRatePct}%)`;
    document.getElementById("immediateTotalEl").textContent = `NT$ ${res.immediateTotal.toLocaleString()}`;
    document.getElementById("grandTotalEl").textContent = `NT$ ${res.grandTotal6M.toLocaleString()}`;
  }
  ids.forEach((id) => document.getElementById(id).addEventListener("input", render));

  const copyBtn = document.getElementById("copyResultBtn");
  if (copyBtn) {
    copyBtn.addEventListener("click", () => {
      const [w, y, m, ins, dep, lv] = ids.map((id) => document.getElementById(id).value);
      const res = calcSeveranceAndUnemployment(w, y, m, ins, dep, lv);
      const summary = `【2026 台灣資遣費 × 失業給付試算】\n月均薪資 NT$${Number(w).toLocaleString()}｜年資 ${y}年${m}個月\n勞退新制資遣費：NT$${res.severancePay.toLocaleString()}（${res.severanceMonths}個月）\n特休未休折現：NT$${res.unusedLeavePay.toLocaleString()}\n失業給付每月：NT$${res.monthlyUnemployment.toLocaleString()}（${res.unemploymentRatePct}%）\n離職＋6個月給付合計：NT$${res.grandTotal6M.toLocaleString()}\n👉 免費試算：https://jimmycmhsieh0801-cloud.github.io/tw-severance-calc/`;
      const done = () => {
        copyBtn.textContent = "✓ 已複製試算摘要，快去貼上分享！";
        setTimeout(() => { copyBtn.textContent = "📋 一鍵複製試算結果摘要（貼到 Line / Threads 討論）"; }, 2200);
        if (typeof gtag === "function") gtag("event", "copy_result_summary", { tool: "tw-severance-calc" });
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(summary).then(done).catch(() => {});
      }
    });
  }
  render();
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = { calcSeveranceAndUnemployment };
}
