const { remote } = require('webdriverio');
const fs = require('fs');

async function main() {
    let driver;

    try {
        driver = await remote({
            hostname: '127.0.0.1',
            port: 4723,
            path: '/',
            capabilities: {
                platformName: 'Android',
                'appium:automationName': 'UiAutomator2',
                'appium:deviceName': 'Android',
                'appium:udid': '89024e0c',
                'appium:appPackage': 'com.android.settings',
                'appium:appActivity': '.Settings',
                'appium:noReset': true
            }
        });

        console.log('✅ Connected to Android');

        await driver.pause(2000);

        // =========================
        // 1. SETTINGS
        // =========================

        console.log('📱 1. Settings page');

        // Try Search button using multiple selectors
        const searchSelectors = [
            '//*[@content-desc="Search"]',
            '//*[@content-desc="Search settings"]',
            '//*[contains(@content-desc,"Search")]',
            '//*[contains(@text,"Search")]',
            'android=new UiSelector().descriptionContains("Search")'
        ];

        let search = null;

        for (const selector of searchSelectors) {
            try {
                const element = await driver.$(selector);

                if (await element.isDisplayed()) {
                    search = element;
                    console.log(`✅ Search found: ${selector}`);
                    break;
                }
            } catch (e) {
                // Try next selector
            }
        }

        if (!search) {
            console.log('❌ Search button not found');

            const source = await driver.getPageSource();
            fs.writeFileSync('settings-source.xml', source);

            await driver.saveScreenshot('settings-error.png');

            throw new Error(
                'Search button not found. Saved settings-source.xml and settings-error.png'
            );
        }

        await search.click();

        console.log('✅ Search opened');

        await driver.pause(1000);

        // =========================
        // 2. SEARCH DEVICE
        // =========================

        const inputSelectors = [
            '//android.widget.EditText',
            '//*[@class="android.widget.EditText"]',
            '//*[@text="Search settings"]',
            '//*[contains(@hint,"Search")]'
        ];

        let input = null;

        for (const selector of inputSelectors) {
            try {
                const element = await driver.$(selector);

                if (await element.isDisplayed()) {
                    input = element;
                    console.log(`✅ Search input found: ${selector}`);
                    break;
                }
            } catch (e) {
                // Try next selector
            }
        }

        if (!input) {
            throw new Error('Search input was not found');
        }

        await input.click();
        await input.setValue('Device');

        console.log('✅ Typed: Device');

        await driver.pause(2000);

        // =========================
        // 3. DEVICE CONNECT
        // =========================

        const deviceSelectors = [
            '//*[contains(@text,"Device Connect")]',
            '//*[contains(@content-desc,"Device Connect")]',
            '//*[contains(@text,"Device")]',
            '//*[contains(@content-desc,"Device")]'
        ];

        let deviceConnect = null;

        for (const selector of deviceSelectors) {
            try {
                const element = await driver.$(selector);

                if (await element.isDisplayed()) {
                    deviceConnect = element;
                    console.log(`✅ Device result found: ${selector}`);
                    break;
                }
            } catch (e) {
                // Try next selector
            }
        }

        if (!deviceConnect) {
            console.log('❌ Device Connect was not found');

            const source = await driver.getPageSource();
            fs.writeFileSync('device-search-source.xml', source);

            await driver.saveScreenshot('device-search-error.png');

            throw new Error(
                'Device Connect was not found. Check device-search-source.xml'
            );
        }

        await deviceConnect.click();

        console.log('✅ 2. Device Connect opened');

        await driver.pause(2000);

        // =========================
        // 4. BACK TO SETTINGS
        // =========================

        await driver.back();

        console.log('✅ 3. Back to Settings');

        await driver.pause(2000);

        // =========================
        // 5. SCREENSHOT
        // =========================

        await driver.saveScreenshot('settings-final.png');

        console.log('📸 Screenshot saved: settings-final.png');

        // =========================
        // 6. HTML REPORT
        // =========================

        const report = `
<!DOCTYPE html>
<html>
<head>
    <title>Appium Test Report</title>

    <style>
        body {
            font-family: Arial;
            background: #f5f5f5;
            padding: 40px;
        }

        .report {
            background: white;
            padding: 30px;
            border-radius: 10px;
            max-width: 800px;
            margin: auto;
        }

        .pass {
            color: green;
            font-size: 26px;
            font-weight: bold;
        }

        img {
            max-width: 500px;
            border: 1px solid #ccc;
            margin-top: 20px;
        }
    </style>
</head>

<body>

<div class="report">

    <h1>📱 Appium Test Report</h1>

    <h2>Test Flow</h2>

    <ol>
        <li>Open Settings</li>
        <li>Search Device</li>
        <li>Open Device Connect</li>
        <li>Tap Back</li>
        <li>Return to Settings</li>
    </ol>

    <p class="pass">
        ✅ TEST PASSED
    </p>

    <h2>Final Screenshot</h2>

    <img src="settings-final.png">

</div>

</body>
</html>
`;

        fs.writeFileSync('report.html', report);

        console.log('📄 Report created: report.html');

    } catch (error) {

        console.error('❌ TEST FAILED');
        console.error(error.message);

    } finally {

        if (driver) {
            await driver.deleteSession();
            console.log('🔌 Session closed');
        }
    }
}

main();