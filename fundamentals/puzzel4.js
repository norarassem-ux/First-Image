const book = {};

function addContact(name, phone) {
  if (Object.prototype.hasOwnProperty.call(book, name)) {
    return `${name} already exists`;
  }

  book[name] = phone;
  return `Added ${name}`;
}

function findContact(name) {
  return Object.prototype.hasOwnProperty.call(book, name)
    ? book[name]
    : "Not found";
}

function removeContact(name) {
  if (!Object.prototype.hasOwnProperty.call(book, name)) {
    return "Not found";
  }

  delete book[name];
  return `Removed ${name}`;
}

function listContacts() {
  return Object.keys(book).sort((a, b) => a.localeCompare(b));
}

console.log(addContact("Sara", "0122 333 4444"));
console.log(addContact("Ali", "0111 222 3333"));
console.log(addContact("Sara", "0999 888 7777"));
console.log(findContact("Sara"));
console.log(findContact("Mona"));
console.log(listContacts());
console.log(removeContact("Ali"));
console.log(`Contacts left: ${Object.keys(book).length}`);
