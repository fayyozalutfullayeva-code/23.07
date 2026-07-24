// function convertCurrency() {
//     let amount = document.getElementById('amount').value;
//     let from = document.getElementById('from').value;
//     let to = document.getElementById('to').value;
 
//     fetch(`https://api.exchangerate-api.com/v4/latest/${from}`)
//     .then(res => res.json())
//     .then(data => {
//         let rate = data.rates[to];
//         document.getElementById('result').innerText = `${amount} ${from} = ${(amount * rate).toFixed(2)} ${to}`;
//     })
//     .catch(() => alert('Error'))
// }


const fromSelect = document.getElementById('from');
const toSelect = document.getElementById('to');
const resultEl = document.getElementById('result');
const btn = document.getElementById('convertBtn');

fromSelect.value = "USD";
toSelect.value = "UZS";

function convertCurrency() {
    let amount = parseFloat(document.getElementById('amount').value);
    let from = fromSelect.value;
    let to = toSelect.value;

    resultEl.classList.remove('error');

    if (!amount || amount <= 0) {
        resultEl.classList.add('error');
        resultEl.innerText = 'Iltimos, summa kiriting';
        return;
    }

    if (from === to) {
        resultEl.innerText = `${amount} ${from} = ${amount.toFixed(2)} ${to}`;
        return;
    }


    fetch(`https://api.exchangerate-api.com/v4/latest/${from}`)
    .then(res => res.json())
    .then(data => {
        let rate = data.rates[to];
        if (!rate) {
            resultEl.classList.add('error');
            resultEl.innerText = 'Bu valyuta uchun kurs topilmadi';
            return;
        }
        resultEl.innerText = `${amount} ${from} = ${(amount * rate).toFixed(2)} ${to}`;
    })
    .catch(() => {
        resultEl.classList.add('error');
        resultEl.innerText = 'Kursni yuklab bo\'lmadi. Qayta urinib ko\'ring';
    })
    .finally(() => {
        btn.disabled = false;
        btn.innerText = 'Конвертировать';
    });
}