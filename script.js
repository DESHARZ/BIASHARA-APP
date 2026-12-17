const navLinks = document.querySelectorAll(".nav-link");
const pages = document.querySelectorAll(".page");

navLinks.forEach(link => {
    link.addEventListener("click", () => {
        navLinks.forEach(btn => {
            btn.classList.remove("active");
        });
        pages.forEach(page => {
            page.classList.remove("active");
        });
        link.classList.add("active");
        const sectionId = link.dataset.section;
        document.getElementById(sectionId).classList.add("active");
    });
});

const addCustomerBtn = document.getElementById("addCustomerBtn");
const customerFormContainer = document.getElementById("customerFormContainer");
const cancelCustomerBtn = document.getElementById("cancelCustomerBtn");

addCustomerBtn.addEventListener("click", () => {
    customerFormContainer.style.display = "block";
});
cancelCustomerBtn.addEventListener("click", () => {
    customerFormContainer.style.display = "none";
});

const customerForm = document.getElementById("customerForm");
const customersTable = document.getElementById("customersTable");
const customerSearch = document.getElementById("customerSearch");

let customers = JSON.parse(localStorage.getItem("customers")) || [];

function displayCustomers(list = customers) {
    customersTable.innerHTML = "";
    
    if (list.length === 0) {
        customersTable.innerHTML = ` <tr> 
        <td colspan="4">No customers registered yet.</td>
        </tr>
        `;
        return;
    }
    list.forEach(customer => {
        const row = document.createElement("tr");
        [customer.name, customer.phone, customer.location].forEach(value => {
            const cell = document.createElement("td");
            cell.textContent = value;
            row.appendChild(cell);
        });
        const actionCell = document.createElement("td");
        const editBtn = document.createElement("button");
        editBtn.textContent = "Edit";
        editBtn.className = "edit-customer";
        editBtn.dataset.id = customer.id;

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        deleteBtn.className = "delete-customer";
        deleteBtn.dataset.id = customer.id;

        actionCell.appendChild(editBtn);
        actionCell.appendChild(deleteBtn);
        row.appendChild(actionCell);

        customersTable.appendChild(row);
    });
}
customerForm.addEventListener("submit", function(event) {

const name = document.getElementById("customerName").value.trim();
const phone = document.getElementById("customerPhone").value.trim();
const location = document.getElementById("customerLocation").value.trim();

const newCustomer = {
    id: Date.now(),
    name: name,
    phone: phone,
    location: location
};
customers.push(newCustomer);
localStorage.setItem("customers", JSON.stringify(customers));
displayCustomers();
customerForm.reset();
customerFormContainer.style.display = "none";
alert("Customer registered successfully!");
});
 customerSearch.addEventListener("input", function() {
    const searchValue = this.value.toLowerCase();
    const filteredCustomers = customers.filter(customer => 
        customer.name.toLowerCase().includes(searchValue) || customer.phone.includes(searchValue)
    );
    displayCustomers(filteredCustomers);
 });
 displayCustomers();

 customersTable.addEventListener("click", function(event) {
    const button = event.target.closest("button");
    if (!button) return;
    const customerId = button.dataset.id;
    const customer = customers.find(c => String(c.id) === String(customerId));
    if (!customer) {
        alert("Customer not found!");
        return;
    }
    if (button.classList.contains("edit-customer")) {
        const newName = prompt("Enter customer name:", customer.name);
        if (newName === null) return;
        const newPhone = prompt("Enter phone number:", customer.phone);
        if (newPhone === null) return;
        const newLocation = prompt("Enter location:", customer.location);
        if (newLocation === null) return;

        if (!newName.trim() || !/^0[17][0-9]{8}$/.test(newPhone.trim()) || !newLocation.trim()) {
            alert("Please enter valid details.");
            return;
        }
        customer.name = newName.trim();
        customer.phone = newPhone.trim();
        customer.location = newLocation.trim();

        localStorage.setItem("customers", JSON.stringify(customers));
        displayCustomers();
        alert("Customer updated successfully!");
    }
    if (button.classList.contains("delete-customer")) {
        if (confirm("Are you sure you want to delete this customer?")) {
            customers = customers.filter(c => String(c.id) !== String(customerId));
            localStorage.setItem("customers", JSON.stringify(customers));
            displayCustomers();
            alert("Customer deleted successfully!");
        }
    }
 });
 const addDeniBtn = document.getElementById("addDeniBtn");
 const deniFormContainer = document.getElementById("deniFormContainer");
 const cancelDeniBtn = document.getElementById("cancelDeniBtn");
 const deniCustomerSelect = document.getElementById("deniCustomer");

 function loadDeniCustomers() {
    const saved = JSON.parse(localStorage.getItem("customers") || "[]");
    deniCustomerSelect.innerHTML = "";
    saved.forEach(customer => {
        const option = document.createElement("option");
        option.value = customer.id;
        option.textContent = customer.name;
        deniCustomerSelect.appendChild(option);
    });
 }
 addDeniBtn.addEventListener("click", () => {
    loadDeniCustomers();
    if (customers.length === 0) {
        alert("Please register a customer first.");
        return;
    }
    deniFormContainer.style.display = "block";
 });
 cancelCustomerBtn.addEventListener("click", () => {
    deniFormContainer.style.display = "none";
 });

 const deniForm = document.getElementById("deniForm");
 const deniTable = document.getElementById("deniTable");

 let deniRecords = JSON.parse(localStorage.getItem("deniRecords")) || [];
 deniForm.addEventListener("submit", function(event) {
    event.preventDefault();
    const customerId  = deniCustomerSelect.value;
    const customer = customers.find(c => String(c.id) === String(customerId));

    if (!customer) {
        alert("Please select a valid customer.");
        return;
    }
    const item = document.getElementById("deniItem").value.trim();
    const amount = Number(document.getElementById("deniAmount").value);
    const date = document.getElementById("deniDate").value;

    if (!item || amount <= 0 || !date) {
        alert("Please enter valid deni details.");
        return;
    }
    const newDeni = {
        id: Date.now(),
        customerId: customer.id,
        customerName: customer.name,
        item: item,
        amount: amount,
        amountPaid: 0,
        balance: amount,
        date: new Date().toISOString().split("T")[0],
        status: "UNPAID"
    };
    deniRecords.push(newDeni);
    localStorage.setItem("deniRecords", JSON.stringify(deniRecords));
    displayDeni();
    deniForm.reset();
    deniFormContainer.style.display = "none";
    alert("Deni recorded successfully!");
 });

 function displayDeni(list = deniRecords) {
    deniTable.innerHTML = "";
    if (deniRecords.length === 0) {
        deniTable.innerHTML = `
        <tr>
           <td colospan="8">No deni records yet.</td>
        </tr>
        `;
        return;
    }
    list.forEach(deni => {
        const row = document.createElement("tr");
        const values = [
            deni.customerName,
            deni.item,
            "KES" + deni.amount.toLocaleString("en-KE"), 
            "KES" + deni.amountPaid.toLocaleString("en-KE"), 
            "KES" + deni.balance.toLocaleString("en-KE"), 
            deni.date,
            deni.status
        ];
        values.forEach(value => {
            const cell = document.createElement("td");
            cell.textContent = value;
            row.appendChild(cell);
        });
        const actionCell = document.createElement("td");
        const editBtn = document.createElement("button");
        editBtn.textContent = "Edit";
        editBtn.className = "edit-deni";
        editBtn.dataset.id = deni.id;

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        deleteBtn.className = "delete-deni";
        deleteBtn.dataset.id = deni.id;

        actionCell.appendChild(editBtn);
        actionCell.appendChild(deleteBtn);

        row.appendChild(actionCell);
        const whatsappCell = document.createElement("td");
        const whatsappBtn = document.createElement("button");

        whatsappBtn.textContent = "Whatsapp";
        whatsappBtn.style.background = "#25d366";
        whatsappBtn.style.color = "white";
        whatsappBtn.style.border = "none";
        whatsappBtn.style.padding = "8px";
        whatsappBtn.style.borderRadius = "5px";

        whatsappBtn.addEventListener("click", function() {
            const customer = customers.find(
                c => String(c.id) === String(deni.customerId)
            );
            if (!customer || !customer.phone) {
                alert("Customer phone number not found.");
                return;
            }
            const phone = customer.phone.replace(/D/g, "").replace(/^0/, "254");
            const message = `Hello ${customer.name}, your outstanding balance for ${deni.item} is KES ${deni.balance}. Kindly make your payment. Thank you.`;

            window.open(
                "https://wa.me/" + phone + "?text=" + encodeURIComponent(message), "_blank"
            );
        });

        whatsappCell.appendChild(whatsappBtn);
        row.appendChild(whatsappCell);

        const smsCell = document.createElement("td");
        const smsBtn = document.createElement("button");

        smsBtn.textContent = "SMS";
        smsBtn.style.background = "#2563eb";
        smsBtn.style.color = "white";
        smsBtn.style.border = "none";
        smsBtn.style.padding = "8px";
        smsBtn.style.borderRadius = "5px";

        smsBtn.addEventListener("click", function() {
            const customer = customers.find(
                c => String(c.id) === String(deni.customerId)
            );
            if (!customer || !customer.phone) {
                alert("Customer phone number not found.");
                return;
            }
            const message = `Hello ${customer.name}, your outstanding balance for ${deni.item} is KES ${deni.balance}. Kindly make your payment. Thank you.`;

            window.location.href = "sms:" + customer.phone + "?body=" + encodeURIComponent(message);
        });
        smsCell.appendChild(smsBtn);
        row.appendChild(smsCell);
        deniTable.appendChild(row);
    });
 }
 displayDeni();

 document.getElementById("deniSearch").addEventListener("input", function() {
    const search = this.value.toLowerCase();
    const filtered = deniRecords.filter(deni => 
        deni.customerName.toLowerCase().includes(search) || 
        deni.item.toLowerCase().includes(search)
    );
    displayDeni(filtered);
    
 });
 document.getElementById("deniStatusFilter").addEventListener("change", function() {
    const selectedStatus = this.value;
    if (selectedStatus === "ALL") {
        displayDeni();
        return;
    }
    const filtered = deniRecords.filter(deni => 
        deni.status === selectedStatus
    );
    displayDeni(filtered);
 });
 deniTable.addEventListener("click", function(event) {
    const button = event.target.closest("button");
    if (!button) return;
    const deniId = button.dataset.id;
    const deni = deniRecords.find(d => String(d.id) === String(deniId));
    if (!deni) return;
    if (button.classList.contains("delete-deni")) {
        if (confirm("Are you sure you want to delete this deni?")) {
            deniRecords = deniRecords.filter( 
                d => String(d.id) !== String(deniId)
            );
            localStorage.setItem("deniRecords", JSON.stringify(deniRecords));
            displayDeni();
            alert("Deni deleted successfully!");
        }
    }
    if (button.classList.contains("edit-deni")) {
        const newItem = prompt("Edit item taken:", deni.item);
        if (newItem === null) return;
        const newDate = prompt("Edit date:", deni.date);
        if (newDate ===null) return;
        const newAmount = prompt("Edit total amount:", deni.amount);
        if (newAmount === null) return;
        const amount = Number(newAmount);
        if (!newItem.trim() || !Number.isFinite(amount) || amount <= 0 || amount < deni.amountPaid || !newDate) {
            alert("invalid details. Amount cannot be less than what has been paid.");
            return;
        }
    deni.item = newItem.trim();
    deni.amount = amount;
    deni.date = newDate;
    deni.balance = amount - deni.amountPaid;

    deni.status = deni.balance === 0 ? "PAID" : 
    deni.amountPaid > 0 ? "PARTIAL" : "UNPAID";

    localStorage.setItem("deniRecords", JSON.stringify(deniRecords));
    displayDeni();
    alert("Deni updated successfully!");
}
         });
         const addPaymentBtn = document.getElementById("addPaymentBtn");
         const paymentFormContainer = document.getElementById("paymentFormContainer");
         const cancelPaymentBtn = document.getElementById("cancelPaymentBtn");
         const paymentDeniSelect = document.getElementById("paymentDeni");

         addPaymentBtn.addEventListener("click", function() {
            paymentDeniSelect.innerHTML = `<option value="">Choose Deni</option>`;
            const unpaidDeni = deniRecords.filter(d => d.balance > 0);
            unpaidDeni.forEach(deni => {
                const option = document.createElement("option");
                option.value = deni.id;
                option.textContent = deni.customerName + " - " + deni.item + "(Balance: KES " + deni.balance.toLocaleString("en-KE") + ")";
                paymentDeniSelect.appendChild(option);
            });
            if (unpaidDeni.length === 0) {
                alert("There is no outstanding debts.");
                return;
            }
            paymentFormContainer.style.display = "block";
         });
         cancelCustomerBtn.addEventListener("click", function() {
            paymentFormContainer.style.display = "none";
         });

         let paymentRecords = JSON.parse(localStorage.getItem("paymentRecords")) || [];
         const paymentForm = document.getElementById("paymentForm");
         const paymentsTable = document.getElementById("paymentsTable");
         paymentForm.addEventListener("submit", function() {
            event.preventDefault();
            const deniId = paymentDeniSelect.value;
            const selectedDeni = deniRecords.find(
                d => String(d.id) === String(deniId)
            );
            if (!selectedDeni) {
                alert("Please select a valid Deni record.");
                return;
            }
            const amount = Number(document.getElementById("paymentAmount").value);
            const date = document.getElementById("paymentDate").value;
            const method = document.getElementById("paymentMethod").value;

            if (!Number.isFinite(amount) || amount <= 0 || !date || !method) {
                alert("Please enter valid payment details.");
                return;
            }
            const customerDebts = deniRecords.filter(d => String(d.customerId) === 
        String(selectedDeni.customerId) && Number(d.balance) > 0);
        const totalBalance = customerDebts.reduce(
            (total, d) => total + Number(d.balance || 0), 0
        );
        if (amount > totalBalance) {
            alert("Payment cannot be greater than the customer's total outstanding balance.");
            return;
        }
        let remainingPayment = amount;
        const transactionId = Date.now();

        customerDebts.forEach((d, index) => {
            if (remainingPayment <= 0) return;
            const oldBalance = Number(d.balance || 0);
            const paymentForThisDebt = Math.min(
                remainingPayment,
                oldBalance
            );
            d.amountPaid = Number(d.amountPaid || 0) + paymentForThisDebt;
            d.balance = oldBalance - paymentForThisDebt;

            if(d.balance <= 0) {
                d.balance = 0;
                d.status = "PAID";
            } else {
                d.status = "PARTIAL";
            }
            const newPayment = {
                id: transactionId + index,
                transactionId: transactionId,
                deniId: d.id,
                customerName: selectedDeni.customerName,
                amount: paymentForThisDebt,
                date: date,
                method: method
            };
            paymentRecords.push(newPayment);
            remainingPayment -= paymentForThisDebt;
        });
        localStorage.setItem(
            "paymentRecords",
            JSON.stringify(paymentRecords)
        );
        localStorage.setItem(
            "deniRecords",
            JSON.stringify(deniRecords)
        );
        displayDeni();
        displayPayments();
        paymentForm.reset();
        paymentFormContainer.style.display = "none";
        alert("Payment recorded successfully!");
         });
         

         function displayPayments() {
            paymentsTable.innerHTML = "";
            if (paymentRecords.length === 0) {
                paymentsTable.innerHTML = `<tr><td colospan="4">No payments recorded yet.</td></tr>`;
                return;
            }
            paymentRecords.forEach(payment =>  {
                const row = document.createElement("tr");
                const values = [
                    payment.date,
                    payment.customerName,
                    "KES " + payment.amount.toLocaleString("en-KE"), payment.method
                ];
                values.forEach(value => {
                    const cell = document.createElement("td");
                    cell.textContent = value;
                    row.appendChild(cell);
                });
                paymentsTable.appendChild(row);
            });
         }
         displayPayments();

         function updateDashboard() {
            const totalDeni = deniRecords.reduce((sum, d) => sum + Number(d.amount || 0), 0);
            const totalPaid = deniRecords.reduce((sum, d) => sum + Number(d.amountPaid || 0), 0);
            const totalBalance = deniRecords.reduce((sum, d) => sum + Number(d.balance || 0), 0);

            document.getElementById("totalDeni").textContent = "KES " + totalDeni.toLocaleString();
            document.getElementById("totalPaid").textContent = "KES " + totalPaid.toLocaleString();
            document.getElementById("totalBalance").textContent = "KES " + totalBalance.toLocaleString();
            document.getElementById("totalCustomers").textContent = customers.length;

            const debtorTotals = {};
            deniRecords.forEach(deni => {
                const key = String(deni.customerId);
                if (!debtorTotals[key]) {
                    debtorTotals[key] = {
                        name: deni.customerName,
                        balance: 0
                    };
                }
                debtorTotals[key].balance += Number(deni.balance || 0);
            });
            const topDebtors = Object.values(debtorTotals)
            .filter(d => d.balance > 0)
            .sort((a, b) => b.balance - a.balance)
            .slice(0, 5);

            const topList = document.getElementById("topDebtorsList");
            topList.innerHTML = "";
            if (topDebtors.length === 0) {
                topList.textContent = "No outstanding debts yet.";
            } else {
                topDebtors.forEach(debtor => {
                    const p = document.createElement("p");
                    p.textContent = debtor.name + " - KES " + debtor.balance.toLocaleString();
                    topList.appendChild(p);
                });
            }
         }
         updateDashboard();

         function generateReport() {
            const totalDeni = deniRecords.reduce((sum, d) => sum + Number(d.amount || 0), 0);
            const totalPaid =paymentRecords.reduce((sum, p) => sum + Number(p.amount || 0), 0);
            const outstanding = deniRecords.reduce((sum, d) =>sum + Number(d.balance) === 0).length;
            const paidCount = deniRecords.filter(d => Number(d.balance || 0) === 0);

            document.getElementById("reportTotalDeni").textContent = "KES " + totalDeni.toLocaleString();
            document.getElementById("reportTotalPaid").textContent = "KES " + totalPaid.toLocaleString();
            document.getElementById("reportOutstanding").textContent = "KES " + Number(outstanding || 0).toLocaleString();
            document.getElementById("reportPaidCount").textContent = paidCount;

            const tbody = document.getElementById("reportTableBody");
            console.log("DeniRecords:", deniRecords);
            console.log("Report table:", tbody);
            tbody.innerHTML = "";
            deniRecords.forEach(d => {
                const row = document.createElement("tr");
                const values = [
                    d.customerName,
                    d.item,
                    "KES " + Number(d.amount || 0).toLocaleString(), 
                    "KES " + Number(d.amountPaid || 0).toLocaleString(),
                    "KES " + Number(d.balance || 0).toLocaleString(),
                    d.status
                ];
                values.forEach(value => {
                    const td = document.createElement("td");
                    td.textContent = value ?? "";
                    row.appendChild(td);
                });
                tbody.appendChild(row);
            });
         }
         document.getElementById("generateReportBtn").addEventListener("click", generateReport);

         function downloadReport() {
            const headers = [
                "Customer",
                "Item",
                "Total Deni",
                "Paid",
                "Balance",
                "Status"
            ];
            const rows = deniRecords.map(d => [
                d.customerName || "",
                d.item || "",
                Number(d.amount || 0),
                Number(d.amountPaid || 0),
                Number(d.balance || 0),
                d.status || ""
            ]);
            const csvContent = [headers, ...rows]
            .map(row => row.map(value => `"` + String(value).replace(/"/g, `""`) + `"`).join(","))
            .join("\n");
            const blob = new Blob([csvContent], {
                type: "text/csv;charset=utf-8;"
            });
            const url = URL.createObjectURL(blob);
            const link = document.createElement("a");

            link.href = url;
            link.download = "Customer_Debt_Report.csv";
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            URL.revokeObjectURL(url);
         }
         document.getElementById("downloadReportBtn").addEventListener("click", downloadReport);
        
         function generatePaymentReport() {
            const tbody = document.getElementById("paymentReportTableBody");
            tbody.innerHTML = "";
            const startDate = document.getElementById("paymentStartDate").value;
            const endDate = document.getElementById("paymentEndDate").value;
            const filteredPayments = paymentRecords.filter(payment => {
                const paymentDate = payment.date;

                if (!paymentDate) return false;
                if (startDate && paymentDate < startDate) return false;
                if (endDate && paymentDate > endDate) return false;
                return true;
            });
            let total = 0;
            filteredPayments.forEach(payment => {
                const deni = deniRecords.find(d => String(d.id) === String(payment.deniId));
                const customer = customers.find(c => String(c.id) === String(deni?.customerId));
                const amount = Number(payment.amount || 0);
                total += amount;
                const row = document.createElement("tr");
                const values = [
                    customer ? customer.name : "Unkwown", 
                    "KES " + amount.toLocaleString(),
                    payment.date || "", 
                    payment.method || ""
                ];
                values.forEach(value => {
                    const td = document.createElement("td");
                    td.textContent = value;
                    row.appendChild(td);
                });
                tbody.appendChild(row);
            });
            document.getElementById("paymentReportTotal").textContent = "KES " + total.toLocaleString();
         }
         const paymentReportButton = document.getElementById("generatePaymentReportBtn");
         if (paymentReportButton) {
            paymentReportButton.addEventListener("click", generatePaymentReport);
         }

         function downloadPaymentReport() {
            const headers = [
                "Customer",
                "Amount Paid",
                "Date",
                "Payment Method"
            ];
            const rows =(window.paymentRecords || []).map(payment => {
                console.log("Payment records for download:", window.paymentRecords);
                const deni = deniRecords.find(
                    d => String(d.id) === String(payment.deniId)
                );
                const customer = customers.find(
                    c => String(c.id) === String(deni?.customerId)
                );
                return [
                    customer ? customer.name : "Unknown",
                    Number(payment.amount || 0),
                    payment.date || "", 
                    payment.method || "" 
                ];
            });
            const csvContent = [headers, ...rows]
            .map(row => row.map(value => '"' + String(value).replace(/"/g, `""`) + `"`).join(","))
            .join("/n");
            const blob = new Blob([csvContent], {
                type: "text/csv;charset=utf-8;"
            });
            const url = URL.createObjectURL(blob);
            const link = document.createElement("a");

            link.href = url;
            link.download = "Payment_History_Report.csv";

            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            URL.revokeObjectURL(url);
         }
         const downloadPaymentButton = document.getElementById("downloadPaymentReportBtn");
         if (downloadPaymentButton) {
            downloadPaymentButton.addEventListener("click", downloadPaymentReport);
         }

         function generateCustomerStatusReports() {
            const outstandingBody = document.getElementById("outstandingTableBody");
            const fullyPaidBody = document.getElementById("fullyPaidTableBody");

            outstandingBody.innerHTML = "";
            fullyPaidBody.innerHTML = "";
            const customerTotals = {};

            deniRecords.forEach(d => {
                const customerRecord = customers.find(c => String(c.id) === String(d.customerId));
                const customerName = customerRecord?.name || 
                (typeof d.customerName === "string"
                    ? d.customerName
                    : d.customerName?.value || "Unknown");
                    const key = d.customerId
                    ? String(d.customerId)
                    : customerName.trim().toLowerCase();
                if (!customerTotals[key]) {
                    customerTotals[key] = {
                        name: customerName,
                        amount: 0,
                        paid: 0,
                        balance: 0
                    };
                }
                customerTotals[key].amount += Number(d.amount || 0);
                customerTotals[key].paid += Number(d.amountPaid || 0);
                customerTotals[key].balance += Number(d.balance || 0);
            });
            Object.values(customerTotals).forEach(customer => {
                const row = document.createElement("tr");
                const values = [
                    customer.name || "",
                    "KES " + customer.amount.toLocaleString(),
                    "KES " + customer.paid.toLocaleString(),
                    "KES " + customer.balance.toLocaleString()
                ];
                values.forEach(value => {
                    const td = document.createElement("td");
                    td.textContent = value;
                    row.appendChild(td);
                });
                if (customer.balance > 0) {
                    outstandingBody.appendChild(row);
                } else if (customer.balance === 0) {
                    fullyPaidBody.appendChild(row);
                }
            });
         }
         const outstandingBtn = document.getElementById("generateOutstandingBtn");
         const fullPaidBtn = document.getElementById("generateFullyPaidBtn");

         if (outstandingBtn) {
            outstandingBtn.addEventListener("click", generateCustomerStatusReports);
         }
         if (fullPaidBtn) {
            fullPaidBtn.addEventListener("click", generateCustomerStatusReports);
         }