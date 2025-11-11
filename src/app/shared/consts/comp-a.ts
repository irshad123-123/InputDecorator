// 1️⃣ This meeting object represents an official corporate discussion scheduled for the company's tech strategy planning. 
// It includes the meeting title, date, time, and a nested location object with details about the city and room where the meeting will be held. 

import { Iadmission, Ibooking, Icart, IclassSchedule, Iconference, IecommerceOrder, Iemployee, Ienrollment, IguestBook, Iinvoice, Imeeting, Imovie, Iorder, IorderNow, IpatientRecord, Iplaylist, Iproduct, IproductSell, IrestuarantOrder, Istudent, Iticket, Itrasaction, ItrasactionBank } from "../models/comp-a";

// Students can use this to build a sentence like: "The meeting titled Tech Strategy Discussion will take place on 2025-12-01 at 4:30 PM in Conference Hall A, Mumbai."
export const meeting : Imeeting = {
  title: 'Tech Strategy Discussion',
  schedule: {
    date: '2025-12-01',
    time: '4:30 PM',
    location: { city: 'Mumbai', room: 'Conference Hall A' }
  }
};



// 2️⃣ This student object describes Aisha Khan’s academic record for her current semester. 
// It has a nested grades object that contains an array of subjects with their marks and an overall grade percentage. 
// Ideal for interpolation like: "Aisha Khan scored 92 in Math and 88 in Science, making her overall grade 90%."
export const student : Istudent = {
  name: 'Aisha Khan',
  grades: {
    subjects: [
      { name: 'Math', marks: 92 },
      { name: 'Science', marks: 88 }
    ],
    overall: 90
  }
};



// 3️⃣ This employee object stores information about a team member working in an IT department. 
// It includes personal details such as name, position, and nested department info containing the department name and floor number.
export const employee : Iemployee = {
  id: 1024,
  info: {
    name: 'Rahul Sharma',
    position: 'Frontend Developer',
    department: { name: 'IT', floor: 3 }
  }
};



// 4️⃣ This booking object shows an international flight reservation for a passenger. 
// It contains the passenger's name and age, along with nested trip details that specify departure, destination, travel date, and seat information.
export const booking : Ibooking = {
  passenger: { name: 'Simran Kaur', age: 29 },
  trip: {
    from: 'Delhi',
    to: 'Paris',
    date: '2025-12-25',
    seat: { type: 'Business', number: '12B' }
  }
};



// 5️⃣ This course object provides full details about a training program, including its duration, instructor’s name, and contact info. 
// The nested contact object contains the instructor’s email and phone number.
export const course = {
  title: 'Full Stack Web Development',
  duration: '6 months',
  instructor: {
    name: 'Vikram Patel',
    contact: { email: 'vikram@learnhub.com', phone: '9876543210' }
  }
};



// 6️⃣ This order object represents an e-commerce order with customer details, multiple items purchased, and the total payable amount. 
// Students can write sentences like: "Anjali Verma purchased a Laptop and Mouse for a total of ₹76200."
export const order : Iorder = {
  orderId: 'ORD-5487',
  customer: { name: 'Anjali Verma' },
  items: [
    { name: 'Laptop', price: 75000 },
    { name: 'Mouse', price: 1200 }
  ],
  total: 76200
};



// 7️⃣ This playlist object stores information about a music playlist, including the playlist name, creator, and an array of songs. 
// Each song has a title and artist, allowing interpolation like: "Arnav’s Chill Vibes playlist includes Ocean Eyes by Billie Eilish."
export const playlist : Iplaylist = {
  name: 'Chill Vibes',
  createdBy: 'Arnav',
  songs: [
    { title: 'Ocean Eyes', artist: 'Billie Eilish' },
    { title: 'Sunflower', artist: 'Post Malone' }
  ]
};



// 8️⃣ This enrollment object contains complete information about a student’s university enrollment, including program details, semester, and subjects with credits. 
// It also includes the advisor’s name and email for academic guidance.
export const enrollment : Ienrollment = {
  student: {
    id: 'ST-303',
    name: 'Divya Nair',
    year: 2,
    program: { name: 'B.Tech CSE', department: 'Computer Science' }
  },
  semester: 'Winter 2025',
  subjects: [
    { code: 'CS501', title: 'Data Structures', credits: 3 },
    { code: 'CS503', title: 'Operating Systems', credits: 4 }
  ],
  advisor: { name: 'Prof. Ajay Kumar', email: 'ajay@univ.edu' }
};



// 9️⃣ This patientRecord object stores complete hospital information for a patient, including the visit date, attending doctor, prescription list, and insurance details. 
// It’s useful to form descriptive sentences like: "Rajeev Mehta visited Dr. Rakesh Sinha from Cardiology on 2025-10-10."
export const patientRecord : IpatientRecord = {
  patientId: 'PT-4523',
  name: 'Rajeev Mehta',
  age: 45,
  visit: {
    date: '2025-10-10',
    doctor: { name: 'Dr. Rakesh Sinha', department: 'Cardiology' },
    prescription: [
      { medicine: 'Aspirin', dosage: '75mg', frequency: 'Once Daily' },
      { medicine: 'Atorvastatin', dosage: '10mg', frequency: 'Night' }
    ]
  },
  insurance: { provider: 'MediCare', policyNo: 'MC-9988' }
};



// 🔟 This transaction object records banking transaction details such as the account holder, amount, transaction type, and branch information. 
// Perfect for lines like: "Farhan Ali credited ₹15000 to his account at the Andheri branch (IFSC: SBIN0001234) on 2025-11-09."
export const transaction : Itrasaction = {
  account: { holder: 'Farhan Ali', number: 'XXXX-7865' },
  details: {
    amount: 15000,
    type: 'Credit',
    date: '2025-11-09',
    branch: { name: 'Andheri', ifsc: 'SBIN0001234' }
  }
};



// 11️⃣ This product object describes a tech gadget with nested manufacturer and review details. 
// It’s ideal to form sentences like: "The SoundMax Wireless Headphones costs ₹4999 and has a 4.5-star rating from 230 reviews."
export const product : Iproduct = {
  name: 'Wireless Headphones',
  price: 4999,
  manufacturer: { brand: 'SoundMax', warranty: '1 year' },
  reviews: { rating: 4.5, total: 230 }
};



// 12️⃣ This movie object gives full details about the film “Interstellar”, including director information and release data. 
// Example interpolation: "Interstellar, directed by Christopher Nolan, was released in 2014 in the English language."
export const movie : Imovie = {
  info: {
    title: 'Interstellar',
    director: { name: 'Christopher Nolan', country: 'UK' },
    release: { year: 2014, language: 'English' }
  }
};



// 13️⃣ This shipment object helps track a delivery. 
// It contains a tracking ID, destination details, and the current delivery status with a last updated date.
export const shipment = {
  trackingId: 'TRK9845',
  destination: { city: 'Chennai', country: 'India' },
  status: { current: 'In Transit', lastUpdated: '2025-11-07' }
};



// 14️⃣ This admission object contains the entire admission record of a student, including college name, course, and session timeline. 
// Example: "Rohan Mehta has been admitted to IIT Bombay for B.Tech CSE from July 2025 to May 2029."
export const admission: Iadmission= {
  student: { name: 'Rohan Mehta', age: 19 },
  college: { name: 'IIT Bombay', course: 'B.Tech CSE' },
  session: { start: '2025-07-01', end: '2029-05-31' }
};



// 15️⃣ This conference object includes information about a tech conference, including the year, venue, and speakers with their respective topics. 
// It’s useful to generate sentences like: "JSConf India 2025 in Goa will feature talks on Web Performance and Angular Best Practices."
export const conference : Iconference = {
  name: 'JSConf India',
  year: 2025,
  location: { city: 'Goa', venue: 'IT Convention Center' },
  speakers: [
    { name: 'Tanvi Singh', topic: 'Web Performance' },
    { name: 'Harish Nair', topic: 'Angular Best Practices' }
  ]
};



// 16️⃣ This invoice object represents a retail invoice containing customer information, purchased items, total cost, and billing date. 
// Great for forming descriptive billing statements.
export const invoice : Iinvoice = {
  invoiceNo: 'INV-2048',
  customer: { name: 'Pooja Desai', city: 'Ahmedabad' },
  billing: {
    items: [
      { name: 'Smartphone', price: 24000 },
      { name: 'Charger', price: 1500 }
    ],
    total: 25500
  },
  date: '2025-10-20'
};



// 17️⃣ This orderNow object tracks an e-commerce delivery for a customer, showing the customer’s name, items ordered, total cost, and delivery status.
export const orderNow : IorderNow = {
  orderId: 'ORD-7856',
  customer: { name: 'Ravi Kumar', location: 'Delhi' },
  items: [
    { name: 'Wireless Mouse', price: 899 },
    { name: 'Keyboard', price: 1299 }
  ],
  totalAmount: 2198,
  status: 'Delivered'
};



// 18️⃣ This ticket object represents airline ticket data, including passenger details, flight information, and travel route. 
// You can interpolate: "Neha Sharma is traveling from Mumbai to Singapore on flight AI-302."
export const ticket : Iticket  = {
  passenger: { name: 'Neha Sharma', age: 29 },
  flight: {
    airline: 'Air India',
    number: 'AI-302',
    route: { from: 'Mumbai', to: 'Singapore' }
  },
  seat: '14B',
  date: '2025-12-04'
};



// 19️⃣ This transactionBank object shows a money transfer between two bank accounts, with sender, receiver, amount, and transaction date.
export const transactionBank : ItrasactionBank = {
  txnId: 'TXN987654',
  sender: { name: 'Kiran Verma', account: 'SB-9820' },
  receiver: { name: 'Manoj Das', account: 'SB-7411' },
  amount: 5000,
  date: '2025-11-02'
};



// 20️⃣ This productSell object represents a laptop listing with its specifications such as processor, storage, and color, along with its selling price.
export const productSell : IproductSell = {
  id: 'PRD-501',
  title: 'MacBook Air M3',
  specs: { processor: 'Apple M3', storage: '512GB SSD', color: 'Midnight' },
  price: 134999
};



// 21️⃣ This guestBook object represents a hotel booking record containing guest details, hotel info, room type, and check-in date.
export const guestBook : IguestBook = {
  bookingId: 'HTL-3342',
  guest: { name: 'Rekha Joshi', nights: 3 },
  hotel: { name: 'Blue Lagoon', city: 'Goa' },
  room: { type: 'Deluxe', number: 407 },
  checkIn: '2025-12-20'
};



// 22️⃣ This cart object represents a user's online shopping cart containing multiple products, their quantity, price, and total cost.
export const cart : Icart = {
  user: { name: 'Simran Kaur' },
  items: [
    { name: 'T-shirt', quantity: 2, price: 799 },
    { name: 'Sneakers', quantity: 1, price: 2999 }
  ],
  total: 4597
};



// 23️⃣ This restaurantOrder object records a customer’s restaurant order, including table number, ordered dishes, and total cost. 
// Can be used for sentences like: "Pratik Deshmukh at table 5 ordered Paneer Tikka and Butter Naan."
export const restaurantOrder :IrestuarantOrder = {
  orderId: 'RES-9807',
  customer: { name: 'Pratik Deshmukh', table: 5 },
  items: [
    { name: 'Paneer Tikka', price: 320 },
    { name: 'Butter Naan', price: 60 }
  ],
  total: 380
};



// 24️⃣ This classSchedule object shows the schedule of a specific class including subject name, teacher, classroom, and start–end time.
export const classSchedule: IclassSchedule = {
  subject: 'Mathematics',
  teacher: { name: 'Mr. Rajesh', room: '201A' },
  time: { start: '10:00 AM', end: '11:00 AM' }
};



// 25️⃣ This ecommerceOrder object is a complete real-world example containing detailed nested objects for customer info, contact details, address, ordered items, payment, and delivery status. 
// It’s great for building a descriptive summary paragraph about an online order.
export const ecommerceOrder:IecommerceOrder = {
  orderId: 'ORD-9999',
  customer: {
    name: 'Tanya Kapoor',
    contact: { email: 'tanya.kapoor@mail.com', phone: '9876543210' },
    address: {
      street: '45, Rosewood Apartments',
      city: 'Gurgaon',
      pin: 122002
    }
  },
  items: [
    { name: 'iPhone 15', qty: 1, price: 79999 },
    { name: 'AirPods Pro', qty: 1, price: 24999 }
  ],
  payment: { mode: 'Credit Card', status: 'Paid' },
  delivery: { expected: '2025-11-12', status: 'Dispatched' }
};
