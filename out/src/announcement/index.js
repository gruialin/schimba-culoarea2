"use strict";
const { extensions, window, env, Uri } = require("vscode");
exports.SETUP_STRING = "liveServer.setup.version";

async function checkNewAnnouncement(memento) {
    const ext = extensions.getExtension("ritwickdey.LiveServer");
    if (!ext || !ext.packageJSON)
        return; // extension not found

    const { announcement, version: installedVersion } = ext.packageJSON || {};
    if (!announcement || typeof announcement !== "object")
        return; // nothing to show

    const stateVersion = (await memento.get(exports.SETUP_STRING)) || "0.0.0";
    if (stateVersion === installedVersion)
        return; // already seen this version

    if (installedVersion !== announcement.onVersion)
        return; // announcement not for this version

    await memento.update(exports.SETUP_STRING, installedVersion);

    const showDetails = "Show Details";
    const choice = await window.showInformationMessage(announcement.message || "", showDetails);
    if (choice !== showDetails)
        return;

    const url = announcement.url || "https://github.com/ritwickdey/vscode-live-server";
    try {
        await env.openExternal(Uri.parse(url));
    } catch (err) {
        console.error("Failed to open announcement URL:", err);
    }
}

exports.checkNewAnnouncement = checkNewAnnouncement;