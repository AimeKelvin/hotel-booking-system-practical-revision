import db from "../config/db.js";

const updateRoomStatuses = (callback) => {
  db.query("UPDATE Rooms SET Status = 'Available'", (err) => {
    if (err) return callback(err);

    db.query(
      `
      UPDATE Rooms
      SET Status = 'Reserved'
      WHERE RoomID IN (
        SELECT RoomID
        FROM Bookings
        WHERE CURDATE() < DATE(CheckInDate)
      )
      `,
      (err) => {
        if (err) return callback(err);

        db.query(
          `
          UPDATE Rooms
          SET Status = 'Occupied'
          WHERE RoomID IN (
            SELECT RoomID
            FROM Bookings
            WHERE CURDATE() >= DATE(CheckInDate)
            AND CURDATE() < DATE(CheckOutDate)
          )
          `,
          callback
        );
      }
    );
  });
};

export const getBookings = (req, res) => {
  updateRoomStatuses((err) => {
    if (err) return res.status(500).json(err);

    db.query("SELECT * FROM Bookings", (err, result) => {
      if (err) return res.status(500).json(err);

      res.status(200).json(result);
    });
  });
};

export const addBooking = (req, res) => {
  const { GuestID, RoomID, CheckInDate, CheckOutDate } = req.body;

  if (!GuestID || !RoomID || !CheckInDate || !CheckOutDate) {
    return res.status(400).json({
      message: "Guest, room, check-in date, and check-out date are required",
    });
  }

  const checkIn = new Date(CheckInDate);
  const checkOut = new Date(CheckOutDate);

  const numberOfNights = Math.ceil(
    (checkOut - checkIn) / (1000 * 60 * 60 * 24)
  );

  if (numberOfNights <= 0) {
    return res.status(400).json({
      message: "Check-out date must be after check-in date",
    });
  }

  db.query(
    "SELECT PricePerNight FROM Rooms WHERE RoomID = ?",
    [RoomID],
    (err, roomResult) => {
      if (err) return res.status(500).json(err);

      if (roomResult.length === 0) {
        return res.status(404).json({
          message: "Room not found",
        });
      }

      const pricePerNight = Number(roomResult[0].PricePerNight);
      const TotalPrice = pricePerNight * numberOfNights;

      db.query(
        `
        INSERT INTO Bookings
        (GuestID, RoomID, CheckInDate, CheckOutDate, TotalPrice)
        VALUES (?, ?, ?, ?, ?)
        `,
        [GuestID, RoomID, CheckInDate, CheckOutDate, TotalPrice],
        (err) => {
          if (err) return res.status(500).json(err);

          updateRoomStatuses((err) => {
            if (err) return res.status(500).json(err);

            res.status(201).json({
              message: "Booking added successfully",
              NumberOfNights: numberOfNights,
              PricePerNight: pricePerNight,
              TotalPrice: TotalPrice,
            });
          });
        }
      );
    }
  );
};

export const deleteBooking = (req, res) => {
  const { id } = req.params;

  db.query("DELETE FROM Bookings WHERE BookingID = ?", [id], (err) => {
    if (err) return res.status(500).json(err);

    updateRoomStatuses((err) => {
      if (err) return res.status(500).json(err);

      res.status(200).json({
        message: "Booking deleted successfully",
      });
    });
  });
};