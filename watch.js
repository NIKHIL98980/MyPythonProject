const chokidar = require("chokidar");
const { exec } = require("child_process");

let timer;

console.log("🟢 Auto GitHub Sync is running...");
console.log("👀 Waiting for you to save files...");

chokidar.watch(".", {
    ignored: [
        /(^|[\/\\])\.git/,
        /(^|[\/\\])node_modules/
    ],
    ignoreInitial: true
}).on("all", (event, path) => {

    // Don't react to this watcher file changing
    if (path === "watch.js") return;

    clearTimeout(timer);

    timer = setTimeout(() => {

        const time = new Date().toLocaleString();

        console.log(`\n📁 Change detected: ${path}`);
        console.log("☁️ Uploading to GitHub...");

        exec(
            `git add . && git diff --cached --quiet || git commit -m "Auto update ${time}" && git push`,
            (error, stdout, stderr) => {
                if (stdout) console.log(stdout);

                if (error) {
                    console.log("❌ Sync error:");
                    console.log(stderr || error.message);
                    return;
                }

                console.log("✅ GitHub updated!");
            }
        );

    }, 3000);
});