const fs = require('fs');
const path = require('path');
const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

const TARGET_DIR = path.join(__dirname, 'files');

// Create a directory to store files if it doesn't exist
if (!fs.existsSync(TARGET_DIR)) {
    fs.mkdirSync(TARGET_DIR);
}

function showMenu() {
    console.log('\n--- File Management Menu ---');
    console.log('1. Create a file');
    console.log('2. Read a file');
    console.log('3. Update a file (Append)');
    console.log('4. Rename a file');
    console.log('5. Delete a file');
    console.log('6. Exit');
    rl.question('Choose an option: ', handleOption);
}

function handleOption(option) {
    switch (option.trim()) {
        case '1':
            createFile();
            break;
        case '2':
            readFile();
            break;
        case '3':
            updateFile();
            break;
        case '4':
            renameFile();
            break;
        case '5':
            deleteFile();
            break;
        case '6':
            console.log('Exiting...');
            rl.close();
            break;
        default:
            console.log('Invalid option. Please try again.');
            showMenu();
    }
}

function createFile() {
    rl.question('Enter filename to create: ', (filename) => {
        rl.question('Enter file content: ', (content) => {
            const filepath = path.join(TARGET_DIR, filename);
            fs.writeFile(filepath, content, (err) => {
                if (err) {
                    console.log('Error creating file:', err.message);
                } else {
                    console.log(`File '${filename}' created successfully.`);
                }
                showMenu();
            });
        });
    });
}

function readFile() {
    rl.question('Enter filename to read: ', (filename) => {
        const filepath = path.join(TARGET_DIR, filename);
        fs.readFile(filepath, 'utf8', (err, data) => {
            if (err) {
                console.log('Error reading file:', err.message);
            } else {
                console.log(`\n--- Content of ${filename} ---`);
                console.log(data);
                console.log('------------------------------');
            }
            showMenu();
        });
    });
}

function updateFile() {
    rl.question('Enter filename to update: ', (filename) => {
        rl.question('Enter content to append: ', (content) => {
            const filepath = path.join(TARGET_DIR, filename);
            fs.appendFile(filepath, '\n' + content, (err) => {
                if (err) {
                    console.log('Error updating file:', err.message);
                } else {
                    console.log(`File '${filename}' updated successfully.`);
                }
                showMenu();
            });
        });
    });
}

function renameFile() {
    rl.question('Enter current filename: ', (oldName) => {
        rl.question('Enter new filename: ', (newName) => {
            const oldPath = path.join(TARGET_DIR, oldName);
            const newPath = path.join(TARGET_DIR, newName);
            fs.rename(oldPath, newPath, (err) => {
                if (err) {
                    console.log('Error renaming file:', err.message);
                } else {
                    console.log(`File renamed to '${newName}' successfully.`);
                }
                showMenu();
            });
        });
    });
}

function deleteFile() {
    rl.question('Enter filename to delete: ', (filename) => {
        const filepath = path.join(TARGET_DIR, filename);
        fs.unlink(filepath, (err) => {
            if (err) {
                console.log('Error deleting file:', err.message);
            } else {
                console.log(`File '${filename}' deleted successfully.`);
            }
            showMenu();
        });
    });
}

console.log('Welcome to the Mini File Manager!');
showMenu();
