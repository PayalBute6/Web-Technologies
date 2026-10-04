const fs = require('fs');

const filename = 'sample_data.txt';

console.log('Starting file operations...');

// 1. Create and Write to the file
fs.writeFile(filename, 'This is the initial text written to the file.\n', (err) => {
    if (err) {
        return console.error('Error creating/writing:', err);
    }
    console.log('1. File created and initial data written successfully.');

    // 2. Append Data to the file (Inside the write callback to ensure sequential execution)
    fs.appendFile(filename, 'This is the appended text.\n', (err) => {
        if (err) {
            return console.error('Error appending:', err);
        }
        console.log('2. Additional data appended successfully.');

        // 3. Read Data from the file (Inside the append callback)
        fs.readFile(filename, 'utf8', (err, data) => {
            if (err) {
                return console.error('Error reading:', err);
            }
            console.log('\n3. File contents read successfully:');
            console.log('-----------------------------------');
            console.log(data);
            console.log('-----------------------------------');
        });
    });
});
