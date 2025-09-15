document.addEventListener("DOMContentLoaded", async function () {
    const productInput = document.getElementById("product");
    const serverInput = document.getElementById("server");
    const statusInput = document.getElementById("status");

    const productDatalist = document.getElementById("products");
    const serverDatalist = document.getElementById("servers");

    const productForm = document.getElementById("productForm");
    const resultDiv = document.getElementById("result");

    let providerData = {};
    let pendingChanges = []; // **儲存要送出的變更**

    const statusMap = {
        "0": "Suspended",
        "1": "Active",
        "2": "Maintenance",
        "3": "System Maintenance"
    };

    async function fetchProviders() {
        try {
            const response = await fetch("/api/product-list");
            if (!response.ok) throw new Error("無法獲取遊戲供應商資料");
            providerData = await response.json();
            renderDatalists();
        } catch (error) {
            console.error("❌ 錯誤:", error);
            resultDiv.innerHTML = "<p>❌ 獲取資料失敗！</p>";
        }
    }

    function renderDatalists() {
        productDatalist.innerHTML = '<option value="all"></option>';
        serverDatalist.innerHTML = '<option value="all"></option>';
    
        const uniqueProducts = new Set();
        const uniqueServers = new Set();
    
        Object.entries(providerData).forEach(([server, products]) => {
            uniqueServers.add(server);
            Object.keys(products).forEach(product => {
                uniqueProducts.add(product);
            });
        });
    
        uniqueProducts.forEach(product => {
            const option = document.createElement("option");
            option.value = product;
            productDatalist.appendChild(option);
        });
    
        uniqueServers.forEach(server => {
            const option = document.createElement("option");
            option.value = server;
            serverDatalist.appendChild(option);
        });
    }
    

    productForm.addEventListener("submit", function (event) {
        event.preventDefault();
        renderTable();
    });

    function renderTable() {
        resultDiv.innerHTML = "";
    
        const selectedProduct = productInput.value.trim();
        const selectedServer = serverInput.value.trim();
        const selectedStatus = statusInput.value.trim();
        fetch(`/api/product-list?product=${selectedProduct}&server=${selectedServer}&status=${selectedStatus}`)
        .then(res => res.json())
        .then(providerData => {
        const table = document.createElement("table");
        table.innerHTML = `
            <tr>
                <th>Product</th>
                <th>Server</th>
                <th>Status</th>
                <th>Action</th>
            </tr>
        `;
    
        Object.entries(providerData).forEach(([server, products]) => {
            if (selectedServer !== "all" && server !== selectedServer) return;
    
            Object.entries(products).forEach(([product, info]) => {
                if (selectedProduct !== "all" && product !== selectedProduct) return;
                if (selectedStatus !== "all" && String(info.product_status) !== selectedStatus) return;
    
                const row = document.createElement("tr");
                row.dataset.product = product;
                row.dataset.server = server;
    
                const statusText = statusMap[String(info.product_status)] || info.product_status;
                const statusColor = info.product_status == 1 ? "green" : info.product_status == 0 ? "red" : "orange";
    
                row.innerHTML = `
                    <td>${product}</td>
                    <td>${server}</td>
                    <td class="status-cell" data-product="${product}" data-server="${server}" style="color: ${statusColor}">${statusText}</td>
                    <td>
                        <select data-product="${product}" data-server="${server}">
                            <option value="">無</option>
                            <option value="0">Suspended</option>
                            <option value="1">Active</option>
                            <option value="2">Maintenance</option>
                            <option value="3">System Maintenance</option>
                        </select>
                    </td>
                `;
    
                row.querySelector("select").addEventListener("change", function () {
                    const newStatus = this.value;
                    updateLocalStatus(product, server, newStatus);
                });
    
                table.appendChild(row);
            });
        });
    
        if (table.rows.length === 1) {
            resultDiv.innerHTML = "<p>沒有符合條件的資料。</p>";
            return;
        }
    
        const submitButton = document.createElement("button");
        submitButton.textContent = "送出變更";
        submitButton.classList.add("bulk-submit-btn");
        submitButton.addEventListener("click", bulkSubmitChanges);
        resultDiv.appendChild(submitButton);
    
        resultDiv.appendChild(table);
    });
    }
    

    function updateLocalStatus(code, server, status) {
        // pendingChanges = pendingChanges.filter(item =>
        //     !(item.product === product && item.server === server)
        // );
        pendingChanges.push({ code, server, status });
    }

    function bulkUpdateStatus(newStatus) {
        console.log("🚀 進入 bulkUpdateStatus, newStatus:", newStatus);

        document.querySelectorAll("#result select").forEach(select => {

            const product = select.dataset.product;
            const server = select.dataset.server;
            const statusCell = document.querySelector(`#result .status-cell[data-product="${product}"][data-server="${server}"]`);
            const currentStatus = statusCell ? statusCell.textContent.trim() : null;

            if (currentStatus === "Suspended" || currentStatus === "Maintenance") {
                console.log(`${product} - ${server}，因為 status=0`);
                return;
            }

            select.value = newStatus;
            updateLocalStatus(product, server, newStatus);
        });
    }

    document.querySelectorAll(".bulk-update-btn").forEach(button => {
        button.addEventListener("click", function () {
            const newStatus = this.getAttribute("data-status");
            bulkUpdateStatus(newStatus);
        });
    });

    async function bulkSubmitChanges() {
        if (pendingChanges.length === 0) {
            alert("沒有變更需要送出！");
            return;
        }

        try {
            const response = await fetch("/api/update-product-status", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ updates: pendingChanges }),
            });

            const result = await response.json();
            if (result.success) {
                alert("✅ 變更已成功送出！");
                pendingChanges = [];
                renderTable();
            } else {
                alert("❌ 變更失敗，請檢查錯誤");
                console.error("錯誤回應:", result);
            }
        } catch (error) {
            console.error("❌ 更新失敗:", error);
            alert("❌ 變更失敗，請重試！");
        }
    }

    fetchProviders();
});