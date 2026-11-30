const fs = require('fs');
const path = require('path');
const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function askDirectory() {
    rl.question('Enter the directory path to search (e.g., ./ or C:/path/to/folder): ', (dirPath) => {
        rl.question('Enter extensions to filter by (comma separated, e.g., .txt,.json,.js): ', (exts) => {
            
            // Clean up and format the extensions
            const extensions = exts
                .split(',')
                .map(e => e.trim().toLowerCase())
                .filter(e => e.length > 0)
                .map(e => e.startsWith('.') ? e : `.${e}`); // Ensure it starts with a dot

            // Read the directory
            fs.readdir(dirPath, (err, files) => {
                if (err) {
                    console.error(`\nError reading directory: ${err.message}`);
                    rl.close();
                    return;
                }

                // Filter files based on extension
                const matchedFiles = files.filter(file => {
                    // If no extensions provided, show all
                    if (extensions.length === 0) return true;
                    
                    const fileExt = path.extname(file).toLowerCase();
                    return extensions.includes(fileExt);
                });

                // Display results
                const filterText = extensions.length > 0 ? `[${extensions.join(', ')}]` : 'ALL';
                console.log(`\n--- Files matching ${filterText} in '${dirPath}' ---`);
                
                if (matchedFiles.length === 0) {
                    console.log('No files found matching the criteria.');
                } else {
                    matchedFiles.forEach(file => {
                        console.log(`- ${file}`);
                    });
                }
                console.log('------------------------------------------------');
                
                rl.close();
            });
        });
    });
}

console.log('=== Directory File Filter ===');
askDirectory();
