import { Component, OnInit } from '@angular/core';
import { Iadmission, Ibooking, Icart, IclassSchedule, Iconference, Icourse, IecommerceOrder, Iemployee, Ienrollment, IguestBook, Iinvoice, Imeeting, Imovie, Iorder, IorderNow, IpatientRecord, Iplaylist, Iproduct, IproductSell, IrestuarantOrder, Ishipment, Istudent, Iticket, Itrasaction, ItrasactionBank } from '../../models/comp-a';
import { admission, booking, cart, classSchedule, conference, course, ecommerceOrder, employee, enrollment, guestBook, invoice, meeting, movie, order, orderNow, patientRecord, playlist, product, productSell, restaurantOrder, shipment, student, ticket, transaction, transactionBank } from '../../consts/comp-a';

@Component({
  selector: 'app-comp-a',
  templateUrl: './comp-a.component.html',
  styleUrls: ['./comp-a.component.scss']
})
export class CompAComponent implements OnInit {

  meeting : Imeeting = meeting;
  student : Istudent = student;
  employee : Iemployee = employee;
  booking : Ibooking = booking;
  course : Icourse = course;
  order : Iorder = order;
  playlist : Iplaylist = playlist;
  enrollment : Ienrollment = enrollment;
  patientRcord : IpatientRecord = patientRecord;
  transaction : Itrasaction = transaction;
  product : Iproduct = product;
  movie : Imovie = movie;
  shipment : Ishipment = shipment;
  asmission : Iadmission = admission;
  conference : Iconference = conference;
  invoice : Iinvoice = invoice;
  orderNow : IorderNow = orderNow;
  ticket : Iticket = ticket; 
  tranactionBank : ItrasactionBank = transactionBank;
  productSell : IproductSell = productSell;
  guestBook : IguestBook = guestBook;
  cart : Icart = cart;
  restuarantOrder : IrestuarantOrder = restaurantOrder;
  classSchedule : IclassSchedule = classSchedule;
  ecommerceOrder : IecommerceOrder = ecommerceOrder;

  constructor() { }

  ngOnInit(): void {
  }

}
