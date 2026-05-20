# Hotel Management System API Test Data

## Users

```json
{
  "Username": "admin",
  "Password": "123456"
}
```

```json
{
  "Username": "kelvin",
  "Password": "password123"
}
```

---

# Guests

```json
{
  "FullName": "John Doe",
  "Phone": "0788123456",
  "NationalID": "1199980076543210",
  "Email": "john@example.com",
  "Adress": "Kigali, Rwanda"
}
```

```json
{
  "FullName": "Alice Uwase",
  "Phone": "0799456789",
  "NationalID": "1200080054321098",
  "Email": "alice@gmail.com",
  "Adress": "Musanze, Rwanda"
}
```

---

# Rooms

```json
{
  "RoomNumber": "101",
  "RoomType": "Single",
  "PricePerNight": 45,
  "Status": "Available"
}
```

```json
{
  "RoomNumber": "102",
  "RoomType": "Double",
  "PricePerNight": 80,
  "Status": "Reserved"
}
```

```json
{
  "RoomNumber": "201",
  "RoomType": "Suite",
  "PricePerNight": 150,
  "Status": "Occupied"
}
```

---

# Bookings

## NOTE:

Before testing bookings:

* GuestID 1 and 2 must already exist
* RoomID 1 and 2 must already exist

```json
{
  "GuestID": 1,
  "RoomID": 1,
  "CheckInDate": "2026-05-20",
  "CheckOutDate": "2026-05-25",
  "TotalPrice": 225
}
```

```json
{
  "GuestID": 2,
  "RoomID": 2,
  "CheckInDate": "2026-06-01",
  "CheckOutDate": "2026-06-04",
  "TotalPrice": 240
}
```

---

# Payments

## NOTE:

Before testing payments:

* BookingID 1 and 2 must already exist

```json
{
  "BookingID": 1,
  "AmountPaid": 225,
  "PaymentDate": "2026-05-19",
  "PaymentMethod": "Cash"
}
```

```json
{
  "BookingID": 2,
  "AmountPaid": 240,
  "PaymentDate": "2026-05-30",
  "PaymentMethod": "Momo Pay"
}
```

```json
{
  "BookingID": 1,
  "AmountPaid": 225,
  "PaymentDate": "2026-05-19",
  "PaymentMethod": "Credit Card"
}
```

---

# Recommended Testing Order

1. Users
2. Guests
3. Rooms
4. Bookings
5. Payments

Because:

* Bookings require existing Guests and Rooms
* Payments require existing Bookings

