import db from "../config/db.js";

export const createRoom = (req, res) => {
    let { RoomNumber, RoomType, PricePerNight, Status } = req.body;
    let sql = `INSERT INTO Rooms (RoomNumber, RoomType, PricePerNight, Status) VALUES (?,?,?,?)`;
    db.query(sql, [RoomNumber, RoomType, PricePerNight, Status] ,(err, result) => {
        if (err) {
            res.status(500).json({ message: "Error creating room" });
        } else {
            res.status(201).json({ message: "Room created successfully", roomId: result.insertId });
        }
    });
}

export const getRooms = (req,res) => {
db.query("SELECT * FROM Rooms", (err, result)=>{
    if(err) res.status(500).json(err)
    res.status(200).json(result)
})

}

