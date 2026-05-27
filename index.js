const inputEl = document.getElementById("input");
const weightReportEl = document.getElementById("weight-report");
const errorEl = document.getElementById("error");
let errorTime;
let weightReportTime;

function updateResults() {
  const inputValue = inputEl.value
  if (inputValue <= 0 || isNaN(inputValue)) {
    errorEl.innerText = "Please enter a valid number!"
  
    clearTimeout(errorTime);
    setTimeout(()=> {
      errorEl.innerText= "";
      inputEl.value = ""
    }, 2000);
  }
  else {
    weightReportEl.innerText = (+inputValue/2.2).toFixed(2);

    clearTimeout(weightReportTime);
    setTimeout(()=> {
      weightReportEl.innerText= "";
      inputEl.value = ""
    }, 10000);
  }
}

inputEl.addEventListener("input", updateResults);