// Page component for v0 preview system
// This is a pure HTML/CSS/JS application, so we export the HTML structure as the default export

export default function Page() {
    return `
        <!DOCTYPE html>
        <html lang="en">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>Web Editor</title>
        </head>
        <body>
            <div class="editor-container">
                <!-- Page content will be managed by pure JS/CSS/HTML -->
                <p>Web Editor is loading...</p>
            </div>
        </body>
        </html>
    `;
}
