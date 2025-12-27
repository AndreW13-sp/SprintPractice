import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-cust-home',
  templateUrl: './cust-home.component.html',
  styleUrls: ['./cust-home.component.css']
})
export class CustHomeComponent implements OnInit {

  username: string = "";  // Variable to store the username
  carriers: any[] = [];  // Holds all carriers
  flights: any[] = [];  // Holds all flights from all carriers
  origins: string[] = [];  // Holds unique origin locations
  destinations: string[] = [];  // Holds unique destination locations

  flightOrigin: string = '';  // User's selected origin
  flightDestination: string = '';  // User's selected destination
  flightDepartureDate: string = '';  // User's selected departure date
  travellers: number = 1;  // Number of travellers
  classType: string = 'economy';  // User-selected class type

  matchingFlights: any[] = [];  // Filtered matching flights based on search
  flightMessage: string = '';  // Message to display when no flights match
  bookings: any[] = [];  // Holds the user's bookings

  constructor(private router: Router) {}

  ngOnInit() {
    // Load carriers from localStorage on component initialization
    const storedCarriers = localStorage.getItem('carriers');
    if (storedCarriers) {
      this.carriers = JSON.parse(storedCarriers);
      this.extractFlights();  // Extract flights from the carriers and populate locations
      this.populateLocations();  // Populate the dropdowns with unique origins and destinations
    } else {
      console.error('No carrier data found in localStorage');
    }

    // Retrieve the loggedInUser from localStorage (if it exists)
    const loggedInUser = localStorage.getItem('loggedInUser');
    if (loggedInUser) {
      this.username = loggedInUser;
    } else {
      this.username = 'Guest';  // Default to 'Guest' if no username is found
    }
  }

  logout() {
    localStorage.removeItem('loggedInUser'); // Remove user from localStorage
    this.router.navigate(['/']); // Redirect to the landing page (adjust the path as needed)
  }

  // Extract flights from carriers and combine them into a single array
  extractFlights() {
    this.flights = [];  // Reset the flights array
    this.carriers.forEach(carrier => {
      this.flights = this.flights.concat(carrier.flights);  // Combine all flights from each carrier
    });
  }

  // Populate the dropdowns with unique origins and destinations
  populateLocations() {
    this.origins = [];
    this.destinations = [];

    // Extract unique origins and destinations from flight data
    this.flights.forEach(flight => {
      if (!this.origins.includes(flight.origin)) {
        this.origins.push(flight.origin);
      }
      if (!this.destinations.includes(flight.destination)) {
        this.destinations.push(flight.destination);
      }
    });

    // Log the values to the console for debugging
    console.log('Origins:', this.origins);
    console.log('Destinations:', this.destinations);
  }

  // Function to search for flights based on user input
  searchFlights(event: Event) {
    event.preventDefault(); // Prevent form submission

    // Check if valid inputs are selected
    if (!this.flightOrigin || !this.flightDestination || !this.flightDepartureDate) {
      this.flightMessage = 'Please fill in all required fields!';
      return;
    }

    // Filter flights based on user input
    this.matchingFlights = this.flights.filter(flight => {
      return flight.origin === this.flightOrigin &&
             flight.destination === this.flightDestination &&
             flight.departureDate === this.flightDepartureDate;
    });

    // Display a message if no flights match
    if (this.matchingFlights.length === 0) {
      this.flightMessage = 'No flights found matching your criteria.';
    } else {
      this.flightMessage = `${this.matchingFlights.length} flight(s) found.`;
    }
  }

  // Book a flight for the selected class (Economy or Business)
  bookFlight(flight: any) {
    if (this.classType === 'economy' && flight.economyClassSeats >= this.travellers) {
      flight.economyClassSeats -= this.travellers; // Decrement available seats
      const booking = {
        flight,
        travellers: this.travellers,
        classType: 'economy'
      };
      this.bookings.push(booking); // Store the booking
      this.flightMessage = `Successfully booked ${this.travellers} seat(s) in Economy class.`;
    } else if (this.classType === 'business' && flight.businessClassSeats >= this.travellers) {
      flight.businessClassSeats -= this.travellers; // Decrement available seats
      const booking = {
        flight,
        travellers: this.travellers,
        classType: 'business'
      };
      this.bookings.push(booking); // Store the booking
      this.flightMessage = `Successfully booked ${this.travellers} seat(s) in Business class.`;
    } else {
      this.flightMessage = `Not enough seats available in ${this.classType} class.`;
    }
  }

  // Cancel a booking and return the seats
  cancelBooking(booking: any) {
    if (booking.classType === 'economy') {
      booking.flight.economyClassSeats += booking.travellers; // Increment available seats
    } else if (booking.classType === 'business') {
      booking.flight.businessClassSeats += booking.travellers; // Increment available seats
    }

    // Remove the booking from the list
    const index = this.bookings.indexOf(booking);
    if (index !== -1) {
      this.bookings.splice(index, 1);
    }

    this.flightMessage = 'Booking canceled and seats returned.';
  }
}
