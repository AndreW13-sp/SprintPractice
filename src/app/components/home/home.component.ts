import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {
  carriers: any[] = []; 
  flights: any[] = []; 
  carrierName: string = ''; 

  discounts: any = {
    '30DaysAdvanceBooking': 0,
    '60DaysAdvanceBooking': 0,
    '90DaysAdvanceBooking': 0,
    'bulkBooking': 0
  }; 

  refunds: any = {
    '2DaysBeforeTravelDate': 0,
    '10DaysBeforeTravelDate': 0,
    '20DaysOrMoreBeforeTravelDate': 0
  }; 

  selectedCarrier: any = null; 
  flightOrigin: string = '';
  flightDestination: string = '';
  flightDepartureDate: string = '';
  flightFare: number = 0;
  seatCapacityBusinessClass: number = 0;
  seatCapacityEconomyClass: number = 0;
  flightDepartureTime: string = '';
  flightArrivalTime: string = '';

  isAddingFlight: boolean = false; 
  showAllFlights: boolean = false; 

  carrierMessage: string = ''; 
  flightMessage: string = ''; 

  constructor(private router: Router) {}

  ngOnInit() {
    
    const storedCarriers = localStorage.getItem('carriers');
    if (storedCarriers) {
      this.carriers = JSON.parse(storedCarriers);
      this.updateFlightsList(); 
    }
  }

  logout() {
    // Clear any session or local storage data if needed
    localStorage.removeItem('loggedInUser');  // Example: Remove user data from localStorage

    // Navigate to the landing page after logout
    this.router.navigate(['/landing']);
  }

  
  addCarrier() {
    if (!this.carrierName) {
      this.carrierMessage = 'Carrier name is required!';
      return;
    }

    const newCarrier = {
      name: this.carrierName,
      discounts: { ...this.discounts },
      refunds: { ...this.refunds },
      flights: [] 
    };

    
    this.carriers.push(newCarrier);
    localStorage.setItem('carriers', JSON.stringify(this.carriers));

    
    this.carrierName = '';
    this.discounts = {
      '30DaysAdvanceBooking': 0,
      '60DaysAdvanceBooking': 0,
      '90DaysAdvanceBooking': 0,
      'bulkBooking': 0
    };
    this.refunds = {
      '2DaysBeforeTravelDate': 0,
      '10DaysBeforeTravelDate': 0,
      '20DaysOrMoreBeforeTravelDate': 0
    };

    this.carrierMessage = 'Carrier added successfully!';
  }

  
  deleteCarrier(carrier: any) {
    const index = this.carriers.indexOf(carrier);
    if (index !== -1) {
      this.carriers.splice(index, 1);
      localStorage.setItem('carriers', JSON.stringify(this.carriers));
      this.updateFlightsList(); 
      this.carrierMessage = 'Carrier deleted successfully!';
    }
  }



  
  addFlight(carrier: any) {
    this.selectedCarrier = carrier; 
    this.isAddingFlight = true; 
  }

  
  saveFlight() {
    if (!this.flightOrigin || !this.flightDestination || !this.flightFare) {
      this.flightMessage = 'Please fill in all required fields for the flight.';
      return;
    }

    const newFlight = {
      carrierName: this.selectedCarrier.name,
      origin: this.flightOrigin,
      destination: this.flightDestination,
      departureDate: this.flightDepartureDate,
      fare: this.flightFare,
      businessClassSeats: this.seatCapacityBusinessClass,
      economyClassSeats: this.seatCapacityEconomyClass,
      departureTime: this.flightDepartureTime,
      arrivalTime: this.flightArrivalTime
    };

    
    this.selectedCarrier.flights.push(newFlight);

    
    localStorage.setItem('carriers', JSON.stringify(this.carriers));

    
    this.updateFlightsList();

    
    this.flightOrigin = '';
    this.flightDestination = '';
    this.flightDepartureDate = '';
    this.flightFare = 0;
    this.seatCapacityBusinessClass = 0;
    this.seatCapacityEconomyClass = 0;
    this.flightDepartureTime = '';
    this.flightArrivalTime = '';

    this.flightMessage = 'Flight added successfully!';
    this.isAddingFlight = false; 
    this.selectedCarrier = null; 
  }

  
  deleteFlight(flight: any) {
    
    for (const carrier of this.carriers) {
      const flightIndex = carrier.flights.findIndex(
        (f: any) =>
          f.origin === flight.origin &&
          f.destination === flight.destination &&
          f.departureDate === flight.departureDate &&
          f.fare === flight.fare
      );
      if (flightIndex !== -1) {
        
        carrier.flights.splice(flightIndex, 1);
        break;
      }
    }
    
    localStorage.setItem('carriers', JSON.stringify(this.carriers));
    
    this.updateFlightsList();
    this.flightMessage = 'Flight deleted successfully!';
  }

  toggleFlightList() {
    this.showAllFlights = !this.showAllFlights;
    this.updateFlightsList(); 
  }

  
  updateFlightsList() {
    this.flights = this.carriers.flatMap((carrier) =>
      carrier.flights.map((flight: any) => ({
        ...flight,
        carrierName: carrier.name 
      }))
    );
  }
}
