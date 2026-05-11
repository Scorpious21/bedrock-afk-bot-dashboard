const API_URL = 'https://bedrock-afk-bot-gf69.onrender.com'; // CHANGE THIS

async function fetchStatus() {
    const response = await fetch(`${API_URL}/api/status`);
    const data = await response.json();
    document.getElementById('status').innerHTML = `
        <strong>Status:</strong> Online<br>
        <strong>Server:</strong> ${data.server.host}:${data.server.port}<br>
        <strong>Message:</strong> "${data.message}" (every ${data.interval}s)<br>
        <strong>Logs:</strong> ${data.logsCount} entries
    `;
}

async function fetchLogs() {
    const response = await fetch(`${API_URL}/api/logs`);
    const logs = await response.json();
    const container = document.getElementById('logList');
    container.innerHTML = logs.map(log => `
        <div class="log-entry ${log.type}">
            <strong>${new Date(log.timestamp).toLocaleString()}</strong><br>
            [${log.source}] ${log.message}
        </div>
    `).join('');
}

function downloadLogs() {
    window.open(`${API_URL}/api/logs/download`, '_blank');
}

function refreshLogs() {
    fetchStatus();
    fetchLogs();
}

setInterval(refreshLogs, 10000); // Auto-refresh every 10 seconds
refreshLogs();