const { remote } = require("webdriverio");
const fs = require("fs");

async function main() {

    const driver = await remote({
        hostname: "127.0.0.1",
        port: 4723,
        path: "/",
        capabilities: {
            platformName: "Android",
            "appium:automationName": "UiAutomator2",
            "appium:deviceName": "89024e0c",
            "appium:appPackage": "com.android.settings",
            "appium:appActivity": ".Settings",
            "appium:noReset": true
        }
    });

    let result = "PASS";
    let errorMessage = "";

    try {
        console.log("✅ Connected to Android");

        // Go back
        await driver.back();
        console.log("✅ Back pressed");

        await driver.pause(2000);

        // Take screenshot
        await driver.saveScreenshot("./settings.png");
        console.log("📸 Screenshot saved");

    } catch (error) {

        result = "FAIL";
        errorMessage = error.message;

        console.log("❌ TEST FAILED");
        console.log(errorMessage);

        // Screenshot when test fails
        await driver.saveScreenshot("./failure.png");
    }

    // Create HTML report
    const report = `
<!DOCTYPE html>
<html>
<head>
    <title>Appium Test Report</title>
    <style>
        body {
            font-family: Arial;
            margin: 40px;
            background: #f5f5f5;
        }

        .report {
            background: white;
            padding: 30px;
            border-radius: 10px;
            max-width: 800px;
        }

        .pass {
            color: green;
            font-size: 30px;
            font-weight: bold;
        }

        .fail {
            color: red;
            font-size: 30px;
            font-weight: bold;
        }

        img {
            max-width: 400px;
            border: 1px solid #ccc;
            margin-top: 20px;
        }
    </style>
</head>

<body>

<div class="report">

    <h1>📱 Appium Test Report</h1>

    <p>
        Test: Android Back Button
    </p>

    <p class="${result === "PASS" ? "pass" : "fail"}">
        ${result === "PASS" ? "✅ TEST PASSED" : "❌ TEST FAILED"}
    </p>

    ${
        errorMessage
        ? `<p><b>Error:</b> ${errorMessage}</p>`
        : ""
    }

    <h2>Screenshot</h2>

    <img src="${result === "PASS" ? "settings.png" : "failure.png"}">

</div>

</body>
</html>
`;

    fs.writeFileSync("./report.html", report);

    console.log("📄 Report created: report.html");

    await driver.deleteSession();
}

main().catch(error => {
    console.error("❌ Main error:", error);
});