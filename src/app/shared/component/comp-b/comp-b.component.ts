import { Component, Input, OnInit } from '@angular/core';
import { Iadmission, Ibooking, Icart, IclassSchedule, Iconference, Icourse, IecommerceOrder, Iemployee, Ienrollment, IguestBook, Iinvoice, Imeeting, Imovie, Iorder, IorderNow, IpatientRecord, Iplaylist, Iproduct, IproductSell, IrestuarantOrder, Ishipment, Istudent, Iticket, Itrasaction, ItrasactionBank } from '../../models/comp-a';
import { admission, booking, cart, classSchedule, conference, course, ecommerceOrder, employee, enrollment, guestBook, invoice, meeting, movie, order, orderNow, patientRecord, playlist, product, productSell, restaurantOrder, shipment, student, ticket, transaction, transactionBank } from '../../consts/comp-a';

@Component({
  selector: 'app-comp-b',
  templateUrl: './comp-b.component.html',
  styleUrls: ['./comp-b.component.scss']
})
export class CompBComponent implements OnInit {

  @Input() forMeeting  : Imeeting = meeting;
  @Input() forStudent : Istudent = student;
  @Input() forEmployee : Iemployee = employee;
  @Input() forBooking : Ibooking = booking;
  @Input() forCourse : Icourse = course;
  @Input() forOrder : Iorder = order;
  @Input() forPlaylist : Iplaylist = playlist;
  @Input() forEnrollment : Ienrollment = enrollment;
  @Input() forPatientRecord : IpatientRecord = patientRecord;
  @Input() forTransaction : Itrasaction = transaction;
  @Input() forProduct : Iproduct = product;
  @Input() forMovie : Imovie = movie;
  @Input() forShipment : Ishipment = shipment;
  @Input() forAdmission : Iadmission = admission;
  @Input() forConference : Iconference = conference;
  @Input() forInvoice : Iinvoice = invoice;
  @Input() forOrderNow : IorderNow = orderNow;
  @Input() forTicket : Iticket = ticket;
  @Input() forTransactionBank : ItrasactionBank = transactionBank;
  @Input() forProductShell : IproductSell = productSell;
  @Input() forGuestBook : IguestBook = guestBook;
  @Input() forCart : Icart = cart;
  @Input() forRestuarantOrder : IrestuarantOrder = restaurantOrder;
  @Input() forClassSchedule : IclassSchedule = classSchedule;
  @Input() forEcommerceOrder : IecommerceOrder = ecommerceOrder
  constructor() { }

  ngOnInit(): void {
  }

}
