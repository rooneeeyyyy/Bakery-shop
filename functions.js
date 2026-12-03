const prompt = require('prompt-sync')({ sigint: true });

let items = [];

function addItem() {
    const newItem = prompt('Enter the item to add: ').trim();
    if (newItem === '') {
        console.log('Error: Item cannot be empty.');
        return;
    }
    items.push(newItem);
    console.log(`"${newItem}" has been added to the list.`);
}

function removeItem() {
    if (items.length === 0) {
        console.log('Error: The list is already empty.');
        return;
    }

    displayItems();
    const input = prompt('Enter the position number of the item to remove: ');
    const position = parseInt(input, 10);

    if (isNaN(position) || position < 1 || position > items.length) {
        console.log(`Error: Invalid position. Please enter a number between 1 and ${items.length}.`);
        return;
    }

    const removed = items.splice(position - 1, 1);
    console.log(`"${removed[0]}" has been removed from the list.`);
}

function displayItems() {
    if (items.length === 0) {
        console.log('The list is currently empty.');
        return;
    }

    console.log('\n--- Current List ---');
    items.forEach((item, index) => {
        console.log(`${index + 1}. ${item}`);
    });
    console.log('--------------------');
}

function clearItems() {
    if (items.length === 0) {
        console.log('The list is already empty.');
        return;
    }
    items = [];
    console.log('All items have been cleared from the list.');
}

while (true) {
    console.log('\nAvailable commands: add, remove, view, clear, exit');
    const command = prompt('Enter a command: ').trim().toLowerCase();

    switch (command) {
        case 'add':
            addItem();
            break;
        case 'remove':
            removeItem();
            break;
        case 'view':
            displayItems();
            break;
        case 'clear':
            clearItems();
            break;
        case 'exit':
            console.log('Exiting program. Goodbye!');
            process.exit(0);
        default:
            console.log('Error: Invalid command. Please choose from add, remove, view, clear, or exit.');
    }
}