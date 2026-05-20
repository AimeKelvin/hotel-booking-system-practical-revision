import db from "../config/db.js"

export let confirmPayment = (req,res) => {
    let {BookingID, AmountPaid, PaymentDate, PaymentMethod}= req.body

    db.query("INSERT INTO Payments (BookingID, AmountPaid, PaymentDate, PaymentMethod) VALUES (?,?,?,?)", [BookingID, AmountPaid, PaymentDate, PaymentMethod], (err)=>{
          if (err) {
            res.status(500).json(err);
        } else {
            res.status(201).json({ message: "Payment Confirmed! 🥳"});
        }
    })
}

export const getPayments = (req,res) => {
db.query("SELECT * FROM Payments", (err, result)=>{
    if(err) res.status(500).json(err)
    res.status(200).json(result)
})
}
