const clients = [
  {
    name: "yosra",
    age: 30,
    address: "oujda",
    phone: "0655-123456"
  },
  {
    name: "ahmed",
    age: 25,
    address: "agadir",
    phone: "0789-567890"
  },
  {
    name: "yahya",
    age: 35,
    address: "casablanca",
    phone: "0655-901200"
  }
];
//  map 
clients.map(client => {
  console.log(
    `Name: ${client.name}, Age: ${client.age}, Address: ${client.address}, Phone: ${client.phone}`
);
});