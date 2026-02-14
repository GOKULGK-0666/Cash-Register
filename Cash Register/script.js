let price = 19.5;

let cid = [
  ["PENNY", 1.01],
  ["NICKEL", 2.05],
  ["DIME", 3.1],
  ["QUARTER", 4.25],
  ["ONE", 90],
  ["FIVE", 55],
  ["TEN", 20],
  ["TWENTY", 60],
  ["ONE HUNDRED", 100]
];

const cashInput = document.getElementById("cash");
const changeDue = document.getElementById("change-due");
const purchaseBtn = document.getElementById("purchase-btn");

const DENOMS = {
  "PENNY": 0.01,
  "NICKEL": 0.05,
  "DIME": 0.10,
  "QUARTER": 0.25,
  "ONE": 1,
  "FIVE": 5,
  "TEN": 10,
  "TWENTY": 20,
  "ONE HUNDRED": 100
};

purchaseBtn.addEventListener("click", () => {

  const cash = Number(cashInput.value);

  if (!cashInput.value) {
    alert("Please enter cash amount");
    return;
  }

  if (cash < price) {
    alert("Customer does not have enough money to purchase the item");
    return;
  }

  if (cash === price) {
    changeDue.textContent =
      "No change due - customer paid with exact cash";
    return;
  }

  let change = Number((cash - price).toFixed(2));

  const totalCID = Number(
    cid.reduce((sum, curr) => sum + curr[1], 0).toFixed(2)
  );

  if (totalCID < change) {
    changeDue.textContent = "Status: INSUFFICIENT_FUNDS";
    return;
  }

  let remaining = change;
  let changeArr = [];

  const reversedCID = [...cid].reverse();

  for (let [name, amount] of reversedCID) {

    let value = DENOMS[name];
    let used = 0;

    while (remaining >= value && amount >= value) {
      remaining = Number((remaining - value).toFixed(2));
      amount = Number((amount - value).toFixed(2));
      used += value;
    }

    if (used > 0) {
      changeArr.push(`${name}: $${used}`);
    }
  }

  if (remaining > 0) {
    changeDue.textContent = "Status: INSUFFICIENT_FUNDS";
    return;
  }

  if (totalCID === change) {

    const closedChange = cid
      .filter(item => item[1] > 0)
      .reverse()
      .map(item => `${item[0]}: $${item[1]}`)
      .join(" ");

    changeDue.textContent = "Status: CLOSED " + closedChange;
    return;
  }

  changeDue.textContent = "Status: OPEN " + changeArr.join(" ");
});