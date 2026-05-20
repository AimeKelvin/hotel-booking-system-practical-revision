import db from "../config/db.js";


export const dailyPaymentsReport = (req, res) => {
  const { date } = req.query;

  db.query(
    "SELECT * FROM Payments WHERE PaymentDate = ?",
    [date],
    (err, result) => {
      if (err) return res.status(500).json(err);
      res.status(200).json(result);
    }
  );
};


export const availableRoomsReport = (req, res) => {
  db.query(
    "SELECT * FROM Rooms WHERE Status = 'Available'",
    (err, result) => {
      if (err) return res.status(500).json(err);
      res.status(200).json(result);
    }
  );
};

export const occupiedRoomsReport = (req, res) => {
  db.query(
    "SELECT * FROM Rooms WHERE Status = 'Occupied'",
    (err, result) => {
      if (err) return res.status(500).json(err);
      res.status(200).json(result);
    }
  );
};

export const bookingsReport = (req, res) => {
  db.query("SELECT * FROM Bookings", (err, result) => {
    if (err) return res.status(500).json(err);
    res.status(200).json(result);
  });
};


export const dailyCheckInsReport = (req, res) => {
  const { date } = req.query;

  db.query(
    "SELECT * FROM Bookings WHERE DATE(CheckInDate) = ?",
    [date],
    (err, result) => {
      if (err) return res.status(500).json(err);
      res.status(200).json(result);
    }
  );
};


export const dailyCheckOutsReport = (req, res) => {
  const { date } = req.query;

  db.query(
    "SELECT * FROM Bookings WHERE DATE(CheckOutDate) = ?",
    [date],
    (err, result) => {
      if (err) return res.status(500).json(err);
      res.status(200).json(result);
    }
  );
};