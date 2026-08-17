const { remote } = require("webdriverio");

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

    try {
        console.log("✅ Connected to Android");

        await driver.pause(2000);

        // Find Device Connect
        const deviceConnect = await driver.$(
            '//*[contains(@text,"Device Connect")]'
        );

        await deviceConnect.waitForDisplayed({
            timeout: 10000
        });

        await deviceConnect.click();

        console.log("✅ Device Connect opened!");

        await driver.pause(3000);

    } catch (error) {
        console.error("❌ Device Connect test failed");
        console.error(error);
    } finally {
        await driver.deleteSession();
    }
}

main();