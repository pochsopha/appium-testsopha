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

    console.log("✅ Settings opened!");

    await driver.pause(5000);

    await driver.deleteSession();
}

main().catch(console.error);