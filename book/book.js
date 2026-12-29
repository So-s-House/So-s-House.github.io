/* Owner-editable booking quote config. Change numbers here only. */
const BOOKING_CONFIG = {
  chatProvider: "channeltalk", // channeltalk | kakao | email
  kakaoUrl: "https://open.kakao.com/o/skK7v90i",
  email: "soshouse.kr@gmail.com",
  minStart: "2027-01-06",
  units: {
    1: {
      monthly: 1000000,
      weekly: 270000,
      weeklyDeposit: 300000,
      minGuests: 1,
      maxGuests: 1,
    },
    2: {
      monthly: 1400000,
      weekly: 350000,
      weeklyDeposit: 330000,
      minGuests: 2,
      maxGuests: 8,
    },
  },
  discounts: [
    { minMonths: 6, rate: 0.2 },
    { minMonths: 3, rate: 0.1 },
    { minMonths: 1, rate: 0 },
  ],
  deposits: {
    standard: 990000,
    low: 500000,
    lowSurcharge: 50000,
  },
};

const STRINGS = {
  en: {
    skip: "Skip to content",
    navHome: "Home",
    title: "Instant quote — So's House",
    description: "Get a stay quote for Unit 1 or Unit 2. Utilities are billed separately.",
    eyebrow: "Booking quote",
    heading: "Get an instant quote",
    lead: "Choose a unit, dates, and stay length. Prices appear only after you pick options.",
    unitLabel: "Unit",
    unit1: "Unit 1 · Samgakji · 1 person",
    unit2: "Unit 2 · Hyochang Park · 2+ people welcome",
    startLabel: "Move-in date",
    stayTypeLabel: "Stay length",
    stayWeeks: "Weeks",
    stayMonths: "Months",
    weeksLabel: "Number of weeks",
    monthsLabel: "Number of months",
    guestsLabel: "Number of guests",
    depositLabel: "Deposit",
    depositStandard: "₩990,000 standard deposit",
    depositLow: "₩500,000 low deposit (+₩50,000 / month)",
    weeklyDepositNote: "Short stays use a fixed deposit. There is no deposit choice.",
    utilitiesNote: "Utilities are billed separately based on actual usage. They are not included in these totals.",
    quoteTitle: "Your quote",
    monthlyRent: "Monthly rent after discount",
    weeklyRate: "Weekly rate",
    discount: "Discount",
    deposit: "Deposit",
    moveOut: "Move-out date",
    firstPayment: "First payment due",
    totalRent: "Total rent for the stay",
    requestCta: "Request this booking",
    confirmNote: "We'll confirm availability and send secure payment details (PayPal or bank transfer) in chat.",
    errorStart: "Move-in must be on or after January 6, 2027.",
    errorGuests1: "Unit 1 is for 1 person.",
    errorGuests2: "Unit 2 welcomes 2 or more people.",
    toastCopied: "Quote copied. Paste it in Kakao chat.",
    toastCopyFail: "Could not copy automatically. Please copy the quote from the card.",
    weekOption: "week",
    weeksOption: "weeks",
    monthOption: "month",
    monthsOption: "months",
  },
  ko: {
    skip: "본문으로",
    navHome: "홈",
    title: "바로 견적 — So's House",
    description: "1호점 또는 2호점 숙박 견적을 확인하세요. 공과금은 별도입니다.",
    eyebrow: "예약 견적",
    heading: "바로 견적 받기",
    lead: "호점, 날짜, 숙박 기간을 고르면 견적이 나타납니다. 가격은 옵션을 고른 뒤에만 표시됩니다.",
    unitLabel: "호점",
    unit1: "1호점 · 삼각지 · 1인",
    unit2: "2호점 · 효창공원 · 2인 이상 가능",
    startLabel: "입주일",
    stayTypeLabel: "숙박 기간",
    stayWeeks: "주",
    stayMonths: "개월",
    weeksLabel: "주 수",
    monthsLabel: "개월 수",
    guestsLabel: "인원",
    depositLabel: "보증금",
    depositStandard: "₩990,000 기본 보증금",
    depositLow: "₩500,000 낮은 보증금 (월 ₩50,000 추가)",
    weeklyDepositNote: "1개월 미만 숙박은 고정 보증금이며, 보증금 선택은 없습니다.",
    utilitiesNote: "공과금은 실사용량에 따라 별도 정산되며, 아래 합계에 포함되지 않습니다.",
    quoteTitle: "견적",
    monthlyRent: "할인 후 월세",
    weeklyRate: "주당 요금",
    discount: "할인",
    deposit: "보증금",
    moveOut: "퇴실일",
    firstPayment: "첫 결제 금액",
    totalRent: "숙박 기간 총 임대료",
    requestCta: "이 견적으로 예약 요청",
    confirmNote: "가능 여부를 확인한 뒤, 안전한 결제 정보(PayPal 또는 계좌송금)를 채팅으로 보내 드립니다.",
    errorStart: "입주일은 2027년 1월 6일 이후여야 합니다.",
    errorGuests1: "1호점은 1인만 가능합니다.",
    errorGuests2: "2호점은 2인 이상 가능합니다.",
    toastCopied: "견적을 복사했습니다. 카카오 채팅에 붙여 넣어 주세요.",
    toastCopyFail: "자동 복사에 실패했습니다. 견적 카드의 내용을 복사해 주세요.",
    weekOption: "주",
    weeksOption: "주",
    monthOption: "개월",
    monthsOption: "개월",
  },
};

(function () {
  const state = { lang: "en" };

  function t(key) {
    return STRINGS[state.lang][key];
  }

  function won(amount) {
    return "₩" + Math.round(amount).toLocaleString("en-US");
  }

  function discountRate(months) {
    const rule = BOOKING_CONFIG.discounts.find(function (item) {
      return months >= item.minMonths;
    });
    return rule ? rule.rate : 0;
  }

  function addDays(iso, days) {
    const date = new Date(iso + "T00:00:00Z");
    date.setUTCDate(date.getUTCDate() + days);
    return date.toISOString().slice(0, 10);
  }

  function addMonths(iso, months) {
    const parts = iso.split("-").map(Number);
    const date = new Date(Date.UTC(parts[0], parts[1] - 1 + months, parts[2]));
    if (date.getUTCDate() !== parts[2]) {
      date.setUTCDate(0);
    }
    return date.toISOString().slice(0, 10);
  }

  function calculateQuote(input) {
    const unit = BOOKING_CONFIG.units[input.unit];
    if (!unit) return { error: "unit" };
    if (!input.start || input.start < BOOKING_CONFIG.minStart) return { error: "start" };
    if (input.guests < unit.minGuests || input.guests > unit.maxGuests) {
      return { error: input.unit === 1 ? "guests1" : "guests2" };
    }

    if (input.stayType === "weeks") {
      const weeks = Math.min(3, Math.max(1, Number(input.weeks) || 1));
      const weeklyRate = unit.weekly;
      const totalRent = weeklyRate * weeks;
      const deposit = unit.weeklyDeposit;
      return {
        unit: input.unit,
        stayType: "weeks",
        weeks: weeks,
        months: 0,
        guests: input.guests,
        start: input.start,
        moveOut: addDays(input.start, weeks * 7),
        discountRate: 0,
        monthlyRent: 0,
        weeklyRate: weeklyRate,
        deposit: deposit,
        firstPayment: totalRent + deposit,
        totalRent: totalRent,
      };
    }

    const months = Math.min(12, Math.max(1, Number(input.months) || 1));
    const rate = discountRate(months);
    const deposit = Number(input.deposit) === BOOKING_CONFIG.deposits.low
      ? BOOKING_CONFIG.deposits.low
      : BOOKING_CONFIG.deposits.standard;
    let monthlyRent = Math.round(unit.monthly * (1 - rate));
    if (deposit === BOOKING_CONFIG.deposits.low) {
      monthlyRent += BOOKING_CONFIG.deposits.lowSurcharge;
    }
    const totalRent = monthlyRent * months;
    return {
      unit: input.unit,
      stayType: "months",
      weeks: 0,
      months: months,
      guests: input.guests,
      start: input.start,
      moveOut: addMonths(input.start, months),
      discountRate: rate,
      monthlyRent: monthlyRent,
      weeklyRate: 0,
      deposit: deposit,
      firstPayment: monthlyRent + deposit,
      totalRent: totalRent,
    };
  }

  function readForm() {
    const stayType = document.querySelector('input[name="stayType"]:checked').value;
    return {
      unit: Number(document.getElementById("unit").value),
      start: document.getElementById("start").value,
      stayType: stayType,
      weeks: Number(document.getElementById("weeks").value),
      months: Number(document.getElementById("months").value),
      guests: Number(document.getElementById("guests").value),
      deposit: Number(document.querySelector('input[name="deposit"]:checked').value),
    };
  }

  function applyQuery() {
    const params = new URLSearchParams(window.location.search);
    const unit = params.get("unit");
    const months = params.get("months");
    const deposit = params.get("deposit");
    const start = params.get("start");
    if (unit === "1" || unit === "2") document.getElementById("unit").value = unit;
    if (months && Number(months) >= 1 && Number(months) <= 12) {
      document.querySelector('input[name="stayType"][value="months"]').checked = true;
      document.getElementById("months").value = String(Number(months));
    }
    if (deposit === "990000" || deposit === "500000") {
      const radio = document.querySelector('input[name="deposit"][value="' + deposit + '"]');
      if (radio) radio.checked = true;
    }
    if (start) document.getElementById("start").value = start;
    syncGuestDefault();
  }

  function syncGuestDefault() {
    const unit = Number(document.getElementById("unit").value);
    const guests = document.getElementById("guests");
    const min = BOOKING_CONFIG.units[unit].minGuests;
    const max = BOOKING_CONFIG.units[unit].maxGuests;
    guests.min = String(min);
    guests.max = String(max);
    if (Number(guests.value) < min || Number(guests.value) > max) guests.value = String(min);
  }

  function syncStayFields() {
    const weekly = document.querySelector('input[name="stayType"]:checked').value === "weeks";
    document.getElementById("weeks-field").hidden = !weekly;
    document.getElementById("months-field").hidden = weekly;
    document.getElementById("deposit-field").hidden = weekly;
    document.getElementById("weekly-deposit-note").hidden = !weekly;
  }

  function quoteSummary(quote) {
    const unitName = quote.unit === 1 ? t("unit1") : t("unit2");
    const lines = [
      t("quoteTitle") + " — So's House",
      t("unitLabel") + ": " + unitName,
      t("startLabel") + ": " + quote.start,
      t("moveOut") + ": " + quote.moveOut,
      t("guestsLabel") + ": " + quote.guests,
    ];
    if (quote.stayType === "weeks") {
      lines.push(t("weeksLabel") + ": " + quote.weeks);
      lines.push(t("weeklyRate") + ": " + won(quote.weeklyRate));
    } else {
      lines.push(t("monthsLabel") + ": " + quote.months);
      lines.push(t("monthlyRent") + ": " + won(quote.monthlyRent));
      lines.push(t("discount") + ": " + Math.round(quote.discountRate * 100) + "%");
    }
    lines.push(t("deposit") + ": " + won(quote.deposit));
    lines.push(t("firstPayment") + ": " + won(quote.firstPayment));
    lines.push(t("totalRent") + ": " + won(quote.totalRent));
    lines.push(t("utilitiesNote"));
    return lines.join("\n");
  }

  function renderQuote() {
    syncStayFields();
    const quote = calculateQuote(readForm());
    const errorEl = document.getElementById("form-error");
    const card = document.getElementById("quote-card");
    if (quote.error) {
      card.hidden = true;
      errorEl.hidden = false;
      errorEl.textContent =
        quote.error === "start" ? t("errorStart") : quote.error === "guests1" ? t("errorGuests1") : t("errorGuests2");
      return null;
    }
    errorEl.hidden = true;
    card.hidden = false;
    document.getElementById("q-rent-label").textContent =
      quote.stayType === "weeks" ? t("weeklyRate") : t("monthlyRent");
    document.getElementById("q-rent").textContent =
      quote.stayType === "weeks" ? won(quote.weeklyRate) : won(quote.monthlyRent);
    document.getElementById("q-discount-row").hidden = quote.stayType === "weeks";
    document.getElementById("q-discount").textContent = Math.round(quote.discountRate * 100) + "%";
    document.getElementById("q-deposit").textContent = won(quote.deposit);
    document.getElementById("q-moveout").textContent = quote.moveOut;
    document.getElementById("q-first").textContent = won(quote.firstPayment);
    document.getElementById("q-total").textContent = won(quote.totalRent);
    return quote;
  }

  function showToast(message) {
    const toast = document.getElementById("toast");
    toast.textContent = message;
    toast.hidden = false;
    window.clearTimeout(showToast.timer);
    showToast.timer = window.setTimeout(function () {
      toast.hidden = true;
    }, 3200);
  }

  function openChannelTalk(text) {
    function tryOpen() {
      if (typeof window.ChannelIO !== "function") return false;
      try {
        window.ChannelIO("openChat", undefined, text);
        return true;
      } catch (err) {
        return false;
      }
    }
    if (tryOpen()) return;
    let tries = 0;
    const timer = window.setInterval(function () {
      tries += 1;
      if (tryOpen() || tries > 20) window.clearInterval(timer);
    }, 250);
  }

  function requestBooking() {
    const quote = renderQuote();
    if (!quote) return;
    const summary = quoteSummary(quote);
    const provider = BOOKING_CONFIG.chatProvider;
    if (provider === "kakao") {
      const copy = navigator.clipboard && navigator.clipboard.writeText
        ? navigator.clipboard.writeText(summary)
        : Promise.reject();
      copy.then(
        function () {
          showToast(t("toastCopied"));
        },
        function () {
          showToast(t("toastCopyFail"));
        }
      );
      window.open(BOOKING_CONFIG.kakaoUrl, "_blank", "noopener,noreferrer");
      return;
    }
    if (provider === "email") {
      const href =
        "mailto:" +
        BOOKING_CONFIG.email +
        "?subject=" +
        encodeURIComponent("So's House booking quote") +
        "&body=" +
        encodeURIComponent(summary);
      window.location.href = href;
      return;
    }
    openChannelTalk(summary);
  }

  function applyLanguage(lang) {
    state.lang = lang === "ko" ? "ko" : "en";
    document.documentElement.lang = state.lang;
    document.title = t("title");
    const desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute("content", t("description"));
    document.querySelectorAll("[data-i18n]").forEach(function (node) {
      const key = node.getAttribute("data-i18n");
      if (STRINGS[state.lang][key]) node.textContent = STRINGS[state.lang][key];
    });
    document.querySelectorAll(".lang-btn").forEach(function (btn) {
      const active = btn.getAttribute("data-lang") === state.lang;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    });
    fillStayOptions();
    renderQuote();
    document.dispatchEvent(new CustomEvent("sohouse:lang", { detail: { lang: state.lang } }));
  }

  function fillStayOptions() {
    const weeks = document.getElementById("weeks");
    const months = document.getElementById("months");
    const weekValue = weeks.value || "1";
    const monthValue = months.value || "1";
    weeks.innerHTML = "";
    months.innerHTML = "";
    for (let i = 1; i <= 3; i += 1) {
      const option = document.createElement("option");
      option.value = String(i);
      option.textContent = i + " " + (i === 1 ? t("weekOption") : t("weeksOption"));
      weeks.appendChild(option);
    }
    for (let i = 1; i <= 12; i += 1) {
      const option = document.createElement("option");
      option.value = String(i);
      option.textContent = i + " " + (i === 1 ? t("monthOption") : t("monthsOption"));
      months.appendChild(option);
    }
    weeks.value = weekValue;
    months.value = monthValue;
  }

  window.SoHouseUI = {
    getLang: function () {
      return state.lang;
    },
  };

  window.SoHouseBooking = {
    config: BOOKING_CONFIG,
    calculateQuote: calculateQuote,
  };

  document.addEventListener("DOMContentLoaded", function () {
    document.getElementById("start").min = BOOKING_CONFIG.minStart;
    document.getElementById("start").value = BOOKING_CONFIG.minStart;
    fillStayOptions();
    applyQuery();
    syncStayFields();
    document.getElementById("quote-form").addEventListener("input", function () {
      syncGuestDefault();
      renderQuote();
    });
    document.getElementById("quote-form").addEventListener("change", function () {
      syncGuestDefault();
      renderQuote();
    });
    document.getElementById("request-booking").addEventListener("click", requestBooking);
    document.querySelectorAll(".lang-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        applyLanguage(btn.getAttribute("data-lang"));
      });
    });
    applyLanguage("en");
  });
})();
