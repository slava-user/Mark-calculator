(function () {
    const avgInput = document.getElementById("avg");
    const countInput = document.getElementById("count");
    const targetInput = document.getElementById("target");
    const button = document.getElementById("calc");
    const result = document.getElementById("result");
    const verdict = document.getElementById("verdict");
    const detail = document.getElementById("detail");

    function showError(message) {
        result.hidden = false;
        verdict.className = "err";
        verdict.textContent = message;
        detail.textContent = "";
    }

    function calcFivesNeeded(avg, count, target) {
        if (target <= avg) {
            return { fives: 0, newAvg: avg };
        }
        if (target >= 5) {
            return null;
        }
        const fives = Math.ceil((count * (target - avg)) / (5 - target));
        const newAvg = (avg * count + 5 * fives) / (count + fives);
        return { fives: fives, newAvg: newAvg };
    }

    function calculate() {
        const avg = parseFloat(avgInput.value.replace(",", "."));
        const count = parseInt(countInput.value, 10);
        const target = parseFloat(targetInput.value.replace(",", "."));

        if (Number.isNaN(avg) || avg < 0 || avg > 5) {
            showError("Средний балл должен быть от 0 до 5.");
            return;
        }
        if (Number.isNaN(count) || count < 0) {
            showError("Количество оценок должно быть целым числом ≥ 0.");
            return;
        }
        if (Number.isNaN(target) || target < 0 || target > 5) {
            showError("Желаемый балл должен быть от 0 до 5.");
            return;
        }

        const res = calcFivesNeeded(avg, count, target);
        result.hidden = false;

        if (res === null) {
            verdict.className = "err";
            verdict.textContent = "Цель 5 недостижима, если средний балл ещё не 5.";
            detail.textContent = "Даже сколько угодно пятёрок дадут средний, только приближающийся к 5, но не равный ему.";
            return;
        }

        if (res.fives === 0) {
            verdict.className = "ok";
            verdict.textContent = "Достаточно текущих оценок!";
            detail.textContent = "Средний балл уже не ниже желаемого.";
            return;
        }

        verdict.className = "ok";
        verdict.textContent = "Нужно пятёрок: " + res.fives;
        detail.textContent =
            "Новый средний балл будет " + res.newAvg.toFixed(2) +
            " (было " + avg.toFixed(2) + ", оценок станет " + (count + res.fives) + ").";
    }

    button.addEventListener("click", calculate);
})();