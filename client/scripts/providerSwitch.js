document.addEventListener("DOMContentLoaded", async function () {
    const providerInput = document.getElementById("provider");
    const productInput = document.getElementById("product");
    const serverInput = document.getElementById("server");
    const statusInput = document.getElementById("status");
    const providerDatalist = document.getElementById("providers");
    const productDatalist = document.getElementById("products");
    const serverDatalist = document.getElementById("servers");
    const providerForm = document.getElementById("providerForm");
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
            const response = await fetch("/api/provider-list");
            if (!response.ok) throw new Error("無法獲取遊戲供應商資料");
            providerData = await response.json();
            renderDatalists();
        } catch (error) {
            console.error("❌ 錯誤:", error);
            resultDiv.innerHTML = "<p>❌ 獲取資料失敗！</p>";
        }
    }
    function renderDatalists() {
        providerDatalist.innerHTML = '<option value="all"></option>';
        productDatalist.innerHTML = '<option value="all"></option>';
        serverDatalist.innerHTML = '<option value="all"></option>';
        const providers = Object.keys(providerData);
        const uniqueProducts = new Set();
        const uniqueServers = new Set();
        providers.forEach(provider => {
            const option = document.createElement("option");
            option.value = provider;
            providerDatalist.appendChild(option);
            Object.entries(providerData[provider]).forEach(([product, servers]) => {
                uniqueProducts.add(product);
                servers.forEach(({ bd }) => {
                    uniqueServers.add(bd);
                });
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
    providerForm.addEventListener("submit", function (event) {
        event.preventDefault();
        renderTable();
    });
    function renderTable() {
        resultDiv.innerHTML = "";
        const selectedProvider = providerInput.value.trim();
        const selectedProduct = productInput.value.trim();
        const selectedServer = serverInput.value.trim();
        const selectedStatus = statusInput.value.trim();
        fetch(`/api/provider-list?providers=${selectedProvider}&product=${selectedProduct}&server=${selectedServer}&status=${selectedStatus}`)
            .then(res => res.json())
            .then(data => {
                const table = document.createElement("table");
                table.innerHTML = `
                    <tr>
                        <th>Provider</th>
                        <th>Product</th>
                        <th>Server</th>
                        <th>Status</th>
                        <th>Action</th>
                    </tr>
                `;
                Object.entries(data).forEach(([provider, products]) => {
                    Object.entries(products).forEach(([product, servers]) => {
                        servers.forEach(({ bd, status }) => {
                            const row = document.createElement("tr");
                            row.dataset.provider = provider;
                            row.dataset.product = product;
                            row.dataset.server = bd;
                            const statusText = statusMap[status] || status;
                            const statusColor = status === "1" ? "green" : status === "0" ? "red" : "orange";
                            row.innerHTML = `
                                <td>${provider}</td>
                                <td>${product}</td>
                                <td>${bd}</td>
                                <td class="status-cell" data-provider="${provider}" data-product="${product}" data-server="${bd}" style="color: ${statusColor}">${statusText}</td>
                                <td>
                                    <select data-provider="${provider}" data-product="${product}" data-server="${bd}">
                                    <option value="" selected>無</option>
                                    <option value="0">Suspended</option>
                                    <option value="1">Active</option>
                                    <option value="2">Maintenance</option>
                                    <option value="3">System Maintenance</option>
                                </select>
                                </td>
                            `;
                            row.querySelector("select").addEventListener("change", function () {
                                const newStatus = this.value;
                                updateLocalStatus(provider, product, bd, newStatus);
                            });
                            table.appendChild(row);
                        });
                    });
                });
                const submitButton = document.createElement("button");
                submitButton.textContent = "送出變更";
                submitButton.classList.add("bulk-submit-btn");
                submitButton.addEventListener("click", bulkSubmitChanges);
                resultDiv.appendChild(submitButton);
                resultDiv.appendChild(table);
            });
    }
    function updateLocalStatus(provider, product, server, status) {
        pendingChanges = pendingChanges.filter(item =>
            !(item.provider === provider && item.product === product && item.server === server)
        );
        pendingChanges.push({ provider, product, server, status });
    }
    function bulkUpdateStatus(newStatus) {
        console.log("🚀 進入 bulkUpdateStatus, newStatus:", newStatus);
        document.querySelectorAll("#result select").forEach(select => {
            const provider = select.dataset.provider;
            const product = select.dataset.product;
            const server = select.dataset.server;
            const statusCell = document.querySelector(`#result .status-cell[data-provider="${provider}"][data-product="${product}"][data-server="${server}"]`);
            const currentStatus = statusCell ? statusCell.textContent.trim() : null;

            if (currentStatus === "Suspended" || currentStatus === "Maintenance") {
                console.log(`⏩ 跳過 ${provider} - ${product} - ${server}，因為 status=0`);
                return;
            }
            select.value = newStatus;
            updateLocalStatus(provider, product, server, newStatus);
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
            const response = await fetch("/api/update-provider-status", {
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