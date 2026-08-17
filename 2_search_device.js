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

    console.log("✅ Settings opened");

    await driver.pause(2000);

    // Find the Search box
    const search = await driver.$(
        'android.widget.EditText'
    );

    await search.waitForDisplayed({ timeout: 5000 });

    // Type Device
    await search.setValue("Device");

    console.log("✅ Typed: Device");

    await driver.pause(3000);

    // Look for Device Connect
    const deviceConnect = await driver.$(
        '//*[@text="Device Connect"]'
    );

    await deviceConnect.waitForDisplayed({ timeout: 5000 });
    await deviceConnect.click();

    console.log("✅ Device Connect opened!");

    await driver.pause(5000);

    await driver.deleteSession();
}

main().catch(console.error);