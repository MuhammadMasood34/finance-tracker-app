let addbutton = document.getElementById("addTransactionBtn");
let addTransactionFormInput = document.getElementById("addTransactionInputBox");
const EditAmountInput = document.getElementById("amountInput");
const EditCategoryInput = document.getElementById("categoryInputBox");
const EditDescriptionInput = document.getElementById("descriptionInput");
const EditDateInput = document.getElementById("dateInput");
const tableBody = document.getElementById("transactionTableBody");
const SaveChangesBtn = document.getElementById("SaveChanges");
var table = document.querySelector("table");
let categoryInput = document.getElementById("categoryFilterInput");
let ResetButtonInFilterBox = document.getElementById("AllTransactionsBtn");
let ShowOnlyIncome = document.getElementById("filterByIncome");
let ShowOnlyExpense = document.getElementById("filterByExpense");
let DateOptionInFilter = document.getElementById("filterByDate")
let DateRangeContainerOption = document.getElementById("DateRangeContainer");
let StartDateInput = document.getElementById("StartDate");
let EndDateInput = document.getElementById("EndDate");
let ArrayOfInputs = [];
let i = 0;
let editingIndex = null;
let TableHeaders;
let row;
let SaveStartDateAfterMatch
let SaveEndDateAfterMatch;
let count1 = 0;
let count2 = 0;
let SearchBox = document.getElementById("SearchInputSection");
let SearchButton = document.getElementById("SearchBtn");
let SearchInputBox = document.getElementById("SearchInput");
let PieChartBtn = document.getElementById("PieChartButton");
const storedData = JSON.parse(localStorage.getItem("ArrayOfInputs"));
const ctx = document.getElementById('myChart');
const LineChart = document.getElementById('myLineChart');
let LineChartButton = document.getElementById("LineChartButton");
if (storedData && Array.isArray(storedData)) {
  ArrayOfInputs = storedData;
  i = ArrayOfInputs.length; // Update your counter based on stored data
  renderTable(filterButtonRender, ArrayOfInputs);
  updateSummary();
}


window.addEventListener(("load"), () => {
  document.getElementById("IdOfTableHeadings").innerHTML = localStorage.getItem("tableHeadingHTML");
  if (ArrayOfInputs.length > 0) {
    TableHeaders.style.display = "table-header-group";
  }
  else {
    TableHeaders.style.display = "none"
  }
})

// Render table
function renderTable(callback, ArrayOfObjects) {
  // TableHeaders.style.display = "none";
  if (!TableHeaders) {
    TableHeaders = document.createElement("thead");
    // TableHeaders.style.display = "none";
    TableHeaders.className = "table-dark"
    TableHeaders.id = "IdOfTableHeadings"
    TableHeaders.innerHTML = `
      <tr>
      <th>Sr No</th>
      <th>Amount</th>
      <th>Category</th>
      <th>Description</th>
      <th>Date</th>
      <th></th>
      </tr>`
    tableBody.before(TableHeaders);
  }
  else {
    TableHeaders.style.display = "table-header-group";
  }
  tableBody.innerHTML = "";
  ArrayOfObjects.forEach((element) => {
    row = document.createElement("tr");
    row.innerHTML = `
        <td>${element.key}</td>
        <td class="${element.Amount < 0 ? 'text-danger' : 'text-success'}">${element.Amount}</td>
        <td>${element.Category}</td>
        <td>${element.Description}</td>
        <td>${element.Date}</td>
        <td>
          <button class="deleteButton btn btn-danger btn-sm">Delete</button>
          <button class="editButton btn btn-warning btn-sm" data-bs-toggle="modal" data-bs-target="#editModal">Edit</button>
        </td>
      `;
    tableBody.appendChild(row);
    (typeof callback === "function") && (callback());
  });
  const headingHTML = document.getElementById("IdOfTableHeadings").innerHTML;
  localStorage.setItem("tableHeadingHTML", headingHTML);

}

// Add transaction UI
function DisplayAddIncomeInputBox() {
  addTransactionFormInput.innerHTML = `
      <div id="formTransitionWrapper" class="transition-wrapper">
        <div class="card shadow-sm p-4" id="transactionFormBox">
          <h5 class="mb-4">Add New Transaction</h5>
          <form>
            <div class="mb-3">
              <label class="form-label">Amount</label>
              <input type="number" class="form-control" id="amount" placeholder="Enter amount">
            </div>
            <div class="mb-3">
              <label class="form-label">Category</label>
              <input type="text" class="form-control" id="category" placeholder="Enter Category">
            </div>
            <div class="mb-3">
              <label class="form-label">Description</label>
              <input type="text" class="form-control" id="description" placeholder="Enter description">
            </div>
            <div class="mb-3">
              <label class="form-label">Date</label>
              <input type="date" class="form-control" id="date">
            </div>
            <button type="submit" class="btn btn-success" id="SaveTransactionId">Save Transaction</button>
          </form>
        </div>
      </div>
    `;

  // Delay the class toggle to allow transition
  setTimeout(() => {
    document.getElementById("formTransitionWrapper").classList.add("show");
  }, 10);
}

// Add transaction logic
addbutton.addEventListener("click", () => {
  DisplayAddIncomeInputBox();
  SearchBox.classList.remove('d-none');
  let saveBtn = document.getElementById("SaveTransactionId");
  let amountInput = document.getElementById("amount");
  let categoryInput = document.getElementById("category");
  let descriptionInput = document.getElementById("description");
  let dateInput = document.getElementById("date");

  saveBtn.addEventListener("click", function (event) {
    event.preventDefault();

    if (
      amountInput.value === "" ||
      categoryInput.value === "" ||
      descriptionInput.value === "" ||
      dateInput.value === ""
    ) {
      alert("Please fill in all fields.");
      return;
    }

    i++;
    ArrayOfInputs.push({
      Amount: amountInput.value,
      Category: categoryInput.value,
      Description: descriptionInput.value,
      Date: dateInput.value,
      key: i
    });
    localStorage.setItem("ArrayOfInputs", JSON.stringify(ArrayOfInputs));

    renderTable(filterButtonRender, ArrayOfInputs);
    CheckRenderTableExistence();
    updateSummary();

    amountInput.value = "";
    categoryInput.value = "";
    descriptionInput.value = "";
    dateInput.value = "";


  });

});

// Delete and edit logic through event delegation
function deleteFunctionality(event, ArrayToDelete) {
  const row = event.target.closest("tr");
  const key = parseInt(row.children[0].textContent);
  const index = ArrayToDelete.findIndex(item => item.key === key);
  if (index !== -1) {
    ArrayToDelete.splice(index, 1);

    for (let k = 0; k < ArrayToDelete.length; k++) {
      ArrayToDelete[k].key = k + 1;
    }
    CheckRenderTableExistence();
    updateSummary();
    i = ArrayToDelete.length;
  }
  localStorage.setItem("ArrayOfInputs", JSON.stringify(ArrayOfInputs));

}
//edit functionality
function editFunctionality(event, ArrayToEdit) {
  const row = event.target.closest("tr");
  const key = parseInt(row.children[0].textContent);

  editingIndex = ArrayToEdit.findIndex(item => item.key === key);
  const data = ArrayToEdit[editingIndex];
  EditAmountInput.value = data.Amount;
  EditCategoryInput.value = data.Category;
  EditDescriptionInput.value = data.Description;
  EditDateInput.value = data.Date;
}
tableBody.addEventListener("click", function (e) {
  if (e.target.classList.contains("deleteButton")) {

    // if (FilteredArrayOfInputs.length > 0) {
    //   deleteFunctionality(e, FilteredArrayOfInputs);
    //   renderTable(filterButtonRender, FilteredArrayOfInputs);
    // }
    // else {
    //   deleteFunctionality(e, ArrayOfInputs);
    //   renderTable(filterButtonRender, ArrayOfInputs);
    // }

    if (FilteredArrayOfInputs.length > 0) {
      // Always delete from main array
      deleteFunctionality(e, ArrayOfInputs);
      if (SearchInputBox.value !== null) {
        FilteredArrayOfInputs = ArrayOfInputs.filter((item) => {
          if (item.Category.toLowerCase().includes(`${SearchInputBox.value.toLowerCase()}`) || item.Description.toLowerCase().includes(`${SearchInputBox.value.toLowerCase()}`)) {
            return item;
          }
        })
        renderTable(filterButtonRender, FilteredArrayOfInputs);
        return;
      }
      // Re-apply the filter after deletion
      if (ShowOnlyIncome.checked) {
        FilteredArrayOfInputs = ArrayOfInputs.filter(item => item.Amount > 0);
      } else if (ShowOnlyExpense.checked) {
        FilteredArrayOfInputs = ArrayOfInputs.filter(item => item.Amount < 0);
      } else if (categoryInput.value.trim() !== "") {
        FilteredArrayOfInputs = ArrayOfInputs.filter(item => item.Category.toLowerCase() === categoryInput.value.toLowerCase());
      }
      if (DateOptionInFilter.checked) {
        ArrayOfInputs.forEach((item, index) => {
          let DateToRenderInTable = item.Date.split('-').join("");
          if (DateToRenderInTable >= SaveStartDateAfterMatch && DateToRenderInTable <= SaveEndDateAfterMatch) {
            FilteredArrayOfInputs[index] = item;
          }
        })
      }
      if (SearchInputBox.value !== null) {
        deleteFunctionality(e, FilteredArrayOfInputs);
      }
      renderTable(filterButtonRender, FilteredArrayOfInputs);
    } else {
      deleteFunctionality(e, ArrayOfInputs);
      renderTable(filterButtonRender, ArrayOfInputs);
    }

    (ArrayOfInputs.length === 0) && (TableHeaders.style.display = "none");
  }

  if (e.target.classList.contains("editButton")) {
    // (FilteredArrayOfInputs.length > 0) ? editFunctionality(e, FilteredArrayOfInputs) : editFunctionality(e, ArrayOfInputs);
    if (FilteredArrayOfInputs.length > 0) {
      editFunctionality(e, FilteredArrayOfInputs);
    }
    else {
      editFunctionality(e, ArrayOfInputs);
    }

  }
});
function editBoxChanges(ArrayToEdit, EditAmountPara, EditCategoryPara, EditDescriptionPara, EditDatePara) {
  ArrayToEdit[editingIndex].Amount = EditAmountPara.value;
  ArrayToEdit[editingIndex].Category = EditCategoryPara.value;
  ArrayToEdit[editingIndex].Description = EditDescriptionPara.value;
  ArrayToEdit[editingIndex].Date = EditDatePara.value;
}

// Save changes from modal
SaveChangesBtn.addEventListener("click", function (e) {
  e.preventDefault();

  if (editingIndex !== null) {
    if (FilteredArrayOfInputs.length > 0 || categoryInput.value.trim() !== "") {
      console.log("The filtered array is : ", FilteredArrayOfInputs);
      console.log("The editing Index is : ", editingIndex);
      editBoxChanges(FilteredArrayOfInputs, EditAmountInput, EditCategoryInput, EditDescriptionInput, EditDateInput);
      renderTable(filterButtonRender, FilteredArrayOfInputs);
    }
    else {
      editBoxChanges(ArrayOfInputs, EditAmountInput, EditCategoryInput, EditDescriptionInput, EditDateInput);
      renderTable(filterButtonRender, ArrayOfInputs);
    }
    updateSummary();
    CheckRenderTableExistence();

    localStorage.setItem("ArrayOfInputs", JSON.stringify(ArrayOfInputs));


    const modalElement = document.getElementById("editModal");
    const modalInstance = bootstrap.Modal.getInstance(modalElement);
    modalInstance.hide();
  }
});



function updateSummary() {
  let income = 0;
  let expense = 0;
  ArrayOfInputs.forEach(item => {
    (item.Amount >= 0) ? income += Number(item.Amount) : expense += Number(item.Amount);
  });
  document.getElementById("incomeAmount").innerText = `Rs. ${income}`;
  document.getElementById("expenseAmount").innerText = `Rs. ${Math.abs(expense)}`;
  document.getElementById("balanceAmount").innerText = `Rs. ${income + expense}`;
}
// document.getElementById("filterByCategory").addEventListener("click",()=>{
//   if(document.getElementById("filterByCategory").checked === true){
//     categoryInput.style = "display:block;";
//   }
// })


function filterButtonRender() {
  const existingBtn = document.getElementById("filterbutton");
  // Avoid creating duplicate buttons
  if (existingBtn) {
    existingBtn.style.display = "block"; // ✅ just re-show if already created
    return;
  }

  const filterBtnContainer = document.createElement("div");
  filterBtnContainer.className = "container text-end mb-3";
  filterBtnContainer.id = "filterButtonContainer"; // optional

  filterBtnContainer.innerHTML = `
    <button class="btn btn-outline-secondary" data-bs-toggle="modal" data-bs-target="#filterModal" id="filterbutton">Filter</button>
    `;
  (table) && (table.after(filterBtnContainer));//this inserts it *after* the table
  document.getElementById("filterbutton").style.display = "block"
  document.addEventListener("change", function (e) {
    if (e.target.id === "filterByCategory") {
      const categoryInputContainer = document.getElementById("categoryInputContainer");
      const actualCategoryInput = document.getElementById("categoryFilterInput"); // ✅ actual input
      (!e.target.checked) && (actualCategoryInput.value = "");
      // (categoryInputContainer) && (categoryInputContainer.style.display = e.target.checked ? "block" : "none");
      if (categoryInputContainer && e.target.checked) {
        categoryInputContainer.style.display = "block";
        setTimeout(() => {
          categoryInputContainer.classList.add("show");
        }, 10);
      } else {
        categoryInputContainer.classList.remove("show");
        setTimeout(() => {
          categoryInputContainer.style.display = "none";
        }, 400); // matches transition duration

      }
    }


    else if (e.target.id === "filterByDate") {
      if (e.target.checked) {
        DateRangeContainerOption.style.display = "block"; // First show it (required before animation)
        setTimeout(() => {
          DateRangeContainerOption.classList.add("show");
        }, 10);
      } else {
        DateRangeContainerOption.classList.remove("show");
        setTimeout(() => {
          DateRangeContainerOption.style.display = "none";
        }, 400); // matches transition duration
      }
    }


  });

}


function CheckRenderTableExistence() {
  (ArrayOfInputs.length === 0) && (document.getElementById("filterbutton").style.display = "none");
  FilteredArrayOfInputs = [];
}

let FilteredArrayOfInputs = [];
let SeeResultbtn = document.getElementById("SeeResults");

SeeResultbtn.addEventListener("click", () => {
  // (StartDateInput.value === 12-12-2003) && (console.log(true));
  // (StartDateInput.value) ? console.log("the condition is true") : console.log("the condition is false");
  let ArrayOfInputsDateInComparableFormat = [];
  ArrayOfInputsDateInComparableFormat = ArrayOfInputs.map(item => {
    return item.Date.split('-').join('');
  });
  // ArrayOfInputs.forEach(item => {
  //   let b = item.Date.split("");
  //   b.forEach((item, index) => {
  //     if (item === "-") b.splice(index, 1);
  //   })
  //   ArrayOfInputsDateInComparableFormat = b.join("");
  // })
  console.log("The  date in Array Of Input is: ", ArrayOfInputsDateInComparableFormat);
  let c = StartDateInput.value.split('-').join('');
  console.log("The input Start date is: ", c);


  let d = EndDateInput.value.split('-').join('');
  console.log("The input End date is: ", d);
  ArrayOfInputsDateInComparableFormat.forEach((item) => {
    if (item === c && count1 <= 0) {
      SaveStartDateAfterMatch = c;
      console.log("start date is matched", SaveStartDateAfterMatch);
      count1++;
    }

    if (item === d && count2 <= 0) {
      SaveEndDateAfterMatch = d;
      console.log("end date is matched", SaveEndDateAfterMatch);
      count2++;
    }

  })
  ArrayOfInputs.forEach((item, index) => {
    let DateToRenderInTable = item.Date.split('-').join("");
    if (DateToRenderInTable >= SaveStartDateAfterMatch && DateToRenderInTable <= SaveEndDateAfterMatch) {
      FilteredArrayOfInputs[index] = item;
    }
  })
  if (FilteredArrayOfInputs.length > 0) {
    renderTable(filterButtonRender, FilteredArrayOfInputs)
    return;
  }
  // let d = EndDateInput.value.split("");
  // d.forEach((item, index) => {
  //   if (item === "-") d.splice(index, 1);
  // })
  // let resultForEndDate = d.join("");
  // if (result === ArrayOfInputsDateInComparableFormat) {
  //   let StoredStartDate = ArrayOfInputsDateInComparableFormat;
  //   console.log(StoredStartDate);
  // }
  // if (resultForEndDate === ArrayOfInputsDateInComparableFormat) {
  //   let StoredEndDate = ArrayOfInputsDateInComparableFormat;
  //   console.log(StoredEndDate);

  // }
  if (ShowOnlyIncome.checked) {
    FilteredArrayOfInputs = [];
    FilteredArrayOfInputs = ArrayOfInputs.filter((item) => item.Amount > 0);
    renderTable(filterButtonRender, FilteredArrayOfInputs)
    // Add income-only filter logic here if needed
    return;
  }
  if (ShowOnlyExpense.checked) {
    FilteredArrayOfInputs = [];
    FilteredArrayOfInputs = ArrayOfInputs.filter((item) => item.Amount < 0);
    renderTable(filterButtonRender, FilteredArrayOfInputs)
    // Add income-only filter logic here if needed
    return;
  }
  if (categoryInput.value === "") {
    renderTable(filterButtonRender, ArrayOfInputs); // ✅ show full table if input is empty
    return;
  }
  FilteredArrayOfInputs = [];
  ArrayOfInputs.forEach((item) => {
    (item.Category.toLowerCase() === categoryInput.value.toLowerCase()) && (FilteredArrayOfInputs.push(item));
  });

  if (FilteredArrayOfInputs.length === 0) {
    alert("No such category");
    return;
  }

  renderTable(filterButtonRender, FilteredArrayOfInputs);
});

function AllTransactionsButton(callback, ArrayofTable, RenderingOffilterButton) {
  FilteredArrayOfInputs = [];
  count1 = 0;
  count2 = 0;
  callback(RenderingOffilterButton, ArrayofTable);
}


// localStorage.setItem("ArrayOfInputs", JSON.stringify(ArrayOfInputs));

// let storedUser = JSON.parse(localStorage.getItem("ArrayOfInputs"));
// console.log(storedUser.name); // Output: Ali

//Search Functionality

SearchButton.addEventListener(("click"), () => {
  if (ArrayOfInputs.length === 0) {
    alert("No data in the table")
  }
  // else if(SearchInputBox.value === null){
  //   alert("No match found");
  // }
  else {
    FilteredArrayOfInputs = ArrayOfInputs.filter((item) => {
      if (item.Category.toLowerCase().includes(`${SearchInputBox.value.toLowerCase().trim()}`) || item.Description.toLowerCase().includes(`${SearchInputBox.value.toLowerCase()}`)) {
        return item;
      }
    })
    if (FilteredArrayOfInputs.length === 0) {
      alert("No match found");
    } else {
      renderTable(filterButtonRender, FilteredArrayOfInputs);
    }
  }
})

PieChartBtn.addEventListener(("click"), () => {
  // 1. Grouping data
  let categoryTotals = {};
  ArrayOfInputs.forEach((item) => {
    const category = item.Category;
    const amount = parseFloat(item.Amount);
    if (categoryTotals[category]) {
      categoryTotals[category] += amount;
    } else {
      categoryTotals[category] = amount;
    }
  });

  // 2. Prepare arrays for chart
  const labels = Object.keys(categoryTotals);
  const data = Object.values(categoryTotals);
  const colors = labels.map(() => `hsl(${Math.random() * 360}, 70%, 70%)`); // random pastel color


  const ctx = document.getElementById('myChart');

  new Chart(ctx, {
    type: 'pie',
    data: {
      labels: labels,
      datasets: [{
        label: 'Finance Tracker',
        data: data,
        backgroundColor: colors,
        borderColor: ['#fff', '#fff', '#fff'],
        borderWidth: 2,
        hoverOffset: 10
      }]
    },
    options: {
      responsive: false,
      plugins: {
        legend: {
          position: 'bottom',
          labels: {
            color: '#333',
            font: {
              size: 14,
              family: 'Arial'
            }
          }
        },
        tooltip: {
          backgroundColor: '#000',
          titleColor: '#fff',
          bodyColor: '#fff'
        }
      }
    }
  });
})

// LineChartButton.addEventListener(("click"), () => {
//   let TotalDailyBalance = {};
//   let TotalMonthlyBalance = {};
//   ArrayOfInputs.forEach((item) => {
//     const category = item.Category;
//     const amount = parseFloat(item.Amount);
//     if (categoryTotals[category]) {
//       categoryTotals[category] += amount;
//     } else {
//       categoryTotals[category] = amount;
//     }
//   });
// })