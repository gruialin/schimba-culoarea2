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

exports.checkNewAnnouncement = checkNewAnnouncement;# go to project root
cd "c:\Users\Test 1\Desktop\schimba-culoarea1"

# ensure target folder exists and copy file (adjust source path if needed)
mkdir -Force .\out\src\announcement
Copy-Item -Path "c:\Users\Test 1\.vscode\extensions\ritwickdey.liveserver-5.7.9\out\src\announcement\index.js" -Destination .\out\src\announcement\

# init repo if needed and set identity
git init
git config user.name "gruialin"
git config user.email "gruia.alin.eta@gmaiol.com"

# set remote and push
git remote remove origin 2>$null || $true
git remote add origin https://github.com/gruialin/schimba-culoarea2.git
git branch -M main
git add .\out\src\announcement\index.js
git commit -m "chore: add cleaned announcement index.js"
git push -u origin main

# if push is rejected because remote has commits:
git pull --rebase origin main
git push origin main