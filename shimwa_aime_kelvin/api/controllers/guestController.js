import db from "../config/db.js"

export let addGuest = (req,res) => {
    let {FullName, Phone, NationalID, Email, Adress} = req.body
db.query("INSERT INTO Guests(FullName, Phone, NationalID, Email, Adress) VALUES (?,?,?,?,?)",[FullName, Phone, NationalID, Email, Adress] , (err, result) => {
        if (err) {
            res.status(500).json(err);
        } else {
            res.status(201).json({ message: "Guest registered successfully", GuestId: result.insertId });
        }
    })
}

export let getGuests = (req,res) => {
db.query("SELECT * FROM Guests", (err, result)=>{
    if(err) res.status(500).json(err)
    res.status(200).json(result)
})
}