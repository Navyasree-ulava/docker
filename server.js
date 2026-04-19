import express from "express";

const app = express();

app.get("/", (req, res) => {
    res.send(`<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Server Started</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }

        body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            background: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%);
            min-height: 100vh;
            display: flex;
            justify-content: center;
            align-items: center;
            color: #e0e0e0;
        }

        .container {
            text-align: center;
            background: rgba(30, 30, 46, 0.8);
            padding: 60px 40px;
            border-radius: 12px;
            box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
            border: 1px solid rgba(255, 255, 255, 0.1);
            max-width: 600px;
            width: 90%;
            backdrop-filter: blur(10px);
        }

        .status-icon {
            font-size: 80px;
            margin-bottom: 20px;
            animation: pulse 2s infinite;
        }

        @keyframes pulse {
            0%, 100% {
                opacity: 1;
                transform: scale(1);
            }
            50% {
                opacity: 0.7;
                transform: scale(1.05);
            }
        }

        h1 {
            font-size: 2.5em;
            margin-bottom: 15px;
            color: #00d4ff;
            font-weight: 700;
            text-shadow: 0 0 10px rgba(0, 212, 255, 0.3);
        }

        .status-text {
            font-size: 1.2em;
            color: #4ade80;
            margin-bottom: 30px;
            font-weight: 500;
        }

        .details {
            background: rgba(0, 0, 0, 0.3);
            padding: 25px;
            border-radius: 8px;
            margin-bottom: 30px;
            border-left: 4px solid #00d4ff;
        }

        .detail-item {
            margin: 12px 0;
            font-size: 1em;
            line-height: 1.6;
        }

        .label {
            color: #00d4ff;
            font-weight: 600;
        }

        .value {
            color: #e0e0e0;
            margin-left: 10px;
        }

        .action-buttons {
            display: flex;
            gap: 15px;
            justify-content: center;
            flex-wrap: wrap;
            margin-top: 30px;
        }

        button {
            padding: 12px 30px;
            font-size: 1em;
            border: none;
            border-radius: 6px;
            cursor: pointer;
            font-weight: 600;
            transition: all 0.3s ease;
        }

        .btn-primary {
            background: linear-gradient(135deg, #00d4ff 0%, #0099cc 100%);
            color: #1a1a2e;
        }

        .btn-primary:hover {
            transform: translateY(-2px);
            box-shadow: 0 6px 20px rgba(0, 212, 255, 0.4);
        }

        .btn-secondary {
            background: rgba(255, 255, 255, 0.1);
            color: #e0e0e0;
            border: 1px solid rgba(255, 255, 255, 0.2);
        }

        .btn-secondary:hover {
            background: rgba(255, 255, 255, 0.15);
            border-color: rgba(255, 255, 255, 0.3);
        }

        .footer {
            margin-top: 30px;
            font-size: 0.9em;
            color: #888;
        }

        .online-indicator {
            display: inline-block;
            width: 12px;
            height: 12px;
            background: #4ade80;
            border-radius: 50%;
            margin-right: 8px;
            animation: blink 1.5s infinite;
        }

        @keyframes blink {
            0%, 49%, 100% {
                opacity: 1;
            }
            50%, 99% {
                opacity: 0.5;
            }
        }
    </style>
</head>
<body>
    <div class="container">
        <div class="status-icon">✓</div>
        <h1>Server Started</h1>
        <div class="status-text">
            <span class="online-indicator"></span>Running
        </div>

        <div class="details">
            <div class="detail-item">
                <span class="label">Status:</span>
                <span class="value">Active & Listening</span>
            </div>
            <div class="detail-item">
                <span class="label">Port:</span>
                <span class="value">3000</span>
            </div>
            <div class="detail-item">
                <span class="label">URL:</span>
                <span class="value">http://localhost:3000</span>
            </div>
            <div class="detail-item">
                <span class="label">Environment:</span>
                <span class="value">Development</span>
            </div>
        </div>

        <div class="action-buttons">
            <button class="btn-primary" onclick="openServer()">Open in Browser</button>
            <button class="btn-secondary" onclick="copyURL()">Copy URL</button>
        </div>

        <div class="footer">
            Ready to accept requests • Last started: <span id="timestamp"></span>
        </div>
    </div>

    <script>
        // Set the current timestamp
        document.getElementById('timestamp').textContent = new Date().toLocaleTimeString();

        function openServer() {
            window.open('http://localhost:5123', '_blank');
        }

        function copyURL() {
            const url = 'http://localhost:5123';
            navigator.clipboard.writeText(url).then(() => {
                alert('URL copied to clipboard!');
            }).catch(() => {
                alert('Failed to copy URL');
            });
        }
    </script>
</body>
</html>`);
});

app.listen(5123, "0.0.0.0", () => {
    console.log("Server is running on http://localhost:5123");
});