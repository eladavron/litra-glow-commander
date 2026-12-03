import streamDeck, { SendToPluginEvent } from "@elgato/streamdeck";
import { JsonValue } from "@elgato/utils";
import { findDevices, getNameForDevice, Device, toggle, DeviceType, isOn, turnOn, turnOff } from 'litra';
import { DataSourcePayload, DataSourceResultItem } from "./sdpi";
import { ActionSettings } from "./settings";

export function sendLightsToUI(ev: SendToPluginEvent<JsonValue, ActionSettings>) {
    if (ev.payload instanceof Object && "event" in ev.payload && ev.payload.event === "getLights") {
        void streamDeck.ui.sendToPropertyInspector({
            event: "getLights",
            items: devicesToItems(getLights())
        } satisfies DataSourcePayload);
    }
}

let openDevices: Device[] = [];

/**
 * Finds all connected Litra devices.
 *
 * `findDevices()` opens a new HID handle for every device each time it's called and never closes it.
 * On macOS, HID handles are opened exclusively, so a second call while a previous handle is still open
 * throws "cannot open device with path ..." and crashes the plugin (see issue #1).
 * To avoid this, handles from the previous call are closed before looking for devices again, which means
 * the returned devices are only valid until the next call - don't hold on to them (e.g. in timers).
 */
export function getLights(): Device[] {
    for (const device of openDevices) {
        try {
            (device.hid as { close?: () => void }).close?.(); // `close` exists on the underlying node-hid handle but isn't in litra's typings
        } catch (error) {
            streamDeck.logger.debug("Failed to close device", device.serialNumber, error);
        }
    }
    openDevices = [];
    openDevices = findDevices();
    streamDeck.logger.debug("Found devices:", openDevices);
    return openDevices;
}

function devicesToItems(devices: Device[]): DataSourceResultItem[] {
    return devices.map(device => ({
        label: `${getNameForDevice(device)} (${device.serialNumber})`,
        value: device.serialNumber
    }));
}

export function getLightBySerialNumber(serialNumber: string): Device | undefined {
    const devices = getLights();
    return devices.find(device => device.serialNumber === serialNumber)
}

export function flashLight(selectedLights: string, times: number = 1) {
    streamDeck.logger.debug("Flashing lights:", selectedLights);
    const device = getLightBySerialNumber(selectedLights);
    if (device) {
        const originalState = isOn(device);
        // Look the light up again when restoring its state, as the handle may have been closed in the meantime.
        const restore = () => {
            const current = getLightBySerialNumber(selectedLights);
            if (!current) return;
            if (originalState) turnOn(current); else turnOff(current);
        };
        if (originalState) turnOff(device); else turnOn(device);
        setTimeout(restore, 700);
        if (times > 1) {
            setTimeout(() => flashLight(selectedLights, times - 1), 1400); //Takes longer to turn on than off
        }
    }
}
