const express = require("express")
const app = express()

const cors = require("cors")

const corsOptions = {
  origin: "*",
  credentials: true
}
app.use(cors(corsOptions))

const {initaizationdatabase} = require("./db/db.connect")
const HotelModel = require("./models/hotel.models")

app.use(express.json())

initaizationdatabase();

// const newHotel = {
//   name: "New Hotel",
//   category: "Mid-Range",
//   location: "123 Main Street, Frazer Town",
//   rating: 4.0,
//   reviews: [],
//   website: "https://hotel-example.com",
//   phoneNumber: "+1234567890",
//   checkInTime: "2:00 PM",
//   checkOutTime: "12:00 PM",
//   amenities: ["Laundry", "Room Service"],
//   priceRange: "$$$ (31-60)",
//   reservationsNeeded: true,
//   isParkingAvailable: true,
//   isWifiAvailable: true,
//   isPoolAvailable: false,
//   isSpaAvailable: false,
//   isRestaurantAvailable: true,
//   photos: ["https://example.com/hotel-photo1.jpg", "https://example.com/hotel-photo2.jpg"],
// };

// const newHotelData = {
//   name: "Lake View",
//   category: "Mid-Range",
//   location: "124 Main Street, Anytown",
//   rating: 3.2,
//   reviews: [],
//   website: "https://lake-view-example.com",
//   phoneNumber: "+1234555890",
//   checkInTime: "2:00 PM",
//   checkOutTime: "12:00 PM",
//   amenities: ["Laundry", "Boating"],
//   priceRange: "$$$ (31-60)",
//   reservationsNeeded: true,
//   isParkingAvailable: false,
//   isWifiAvailable: true,
//   isPoolAvailable: false,
//   isSpaAvailable: false,
//   isRestaurantAvailable: false,
//   photos: ["https://example.com/hotel1-photo1.jpg", "https://example.com/hotel1-photo2.jpg"],
// };

// const newHotelInfo = {
//   name: "Sunset Resort",
//   category: "Resort",
//   location: "12 Main Road, Anytown",
//   rating: 4.0,
//   reviews: [],
//   website: "https://sunset-example.com",
//   phoneNumber: "+1299655890",
//   checkInTime: "2:00 PM",
//   checkOutTime: "11:00 AM",
//   amenities: ["Room Service", "Horse riding", "Boating", "Kids Play Area", "Bar"],
//   priceRange: "$$$$ (61+)",
//   reservationsNeeded: true,
//   isParkingAvailable: true,
//   isWifiAvailable: true,
//   isPoolAvailable: true,
//   isSpaAvailable: true,
//   isRestaurantAvailable: true,
//   photos: ["https://example.com/hotel2-photo1.jpg", "https://example.com/hotel2-photo2.jpg"],
// };

// async function createNewHotel(newHotel){
//     try{
//      const hotel = new HotelModel(newHotel)
//     const saveHotel = await hotel.save()
//     console.log("New Hotel Data Add", saveHotel)
//     }catch(error){
//         throw error
//     }
    
// }
// // createNewHotel(newHotel)

// Question 1: function to create a new hotel data 

// async function createNewHotelData(newHotelData){
//   try{
//        const newHotel = new HotelModel(newHotelData)
//        const saveData = await newHotel.save()
//        console.log(saveData)
//   }catch(error){
//        throw error
//   }
// }
// //createNewHotelData(newHotelData)

// // Question 2: create another hotel data in the database.
async function createNewHotelInfo(newHotelInfo){
  try{
       const newHotel = new HotelModel(newHotelInfo)
       const saveData = await newHotel.save()
       return saveData
  }catch(error){
       throw error
  }
}

app.post("/hotels", async (req, res) => {
  try{
    const hotel = await createNewHotelInfo(req.body)
    res.status(201).json({message: "added new data successfully", newData: hotel})

  }catch(error){
    res.status(500).json({error: "Failed to add new hotels data"})
  }
})
// createNewHotelInfo(newHotelInfo)

// Question 3: Create a function to read all hotels from the database.

async function readAllHotelsData(){
  try{
      const readAll = await HotelModel.find()
      return readAll
  }catch(error){
      throw error
  }
}


app.get("/hotels", async(req, res) => {
  try{
    const  hotels = await readAllHotelsData()
    if(hotels.length != 0){
      res.status(201).json(hotels)
    }else{
      res.status(404).json({error: "not found"})
    }
  }catch(error){
    res.status(500).json({error: "Failed to fetch the data"})
  }
})
// readAllHotelsData()

// Question 4: Create a function to read a hotel by its name ("Lake View").

async function readByName(nameValue){
  try{
     const readName = await HotelModel.find({name: nameValue})
     return readName
  }catch(error){
throw error
  }
}

app.get("/hotels/:hotelName", async (req, res) => {
  try{
    const hotels = await readByName(req.params.hotelName)
    if(hotels.length != 0){
      res.json(hotels)
    }else{
      res.status(404).json({error: "not found"})
    }

  }catch(error){
    res.status(500).json({error: "Failed to fetch the hotel name"})
  }
})
// readByName("Lake View")

// Question 5: Create a function to read all hotels which offers parking space.

async function readByParkingSpace(parkingAvailable){
  try{
     const parkingSpace = await HotelModel.find({isParkingAvailable: parkingAvailable})
     console.log(parkingSpace)
  }catch(error){
    throw error
  }
}
// readByParkingSpace(true)

// Question 6: Create a function to read all hotels which has restaurant available

async function readByRestaurant(restaurantAvailable){
  try{ 
    const restaurant =await HotelModel.find({isRestaurantAvailable: restaurantAvailable})
    console.log(restaurant)

  }catch(error){
    throw error
  }
}
// readByRestaurant(true)

// Question 7: Create a function to read all hotels by category ("Mid-Range").

async function readByCategory(categoryValue){
  try{ 
    const category =await HotelModel.find({category: categoryValue})
    return category

  }catch(error){
    throw error
  }
}

app.get("/hotels/category/:hotelCategory", async (req, res) => {
  try{
    const category = await readByCategory(req.params.hotelCategory)
    if(category.length != 0){
      res.json(category)
    }else{
      res.status(404).json({error: "not found"})
    }

  }catch(error){
    res.status(500).json({error: "Faild to fetch the hotel category"})
  }
})
// readByCategory("Mid-Range")

// Question8: Create a function to read all hotels by price range ("$$$$ (61+)").

async function readByPriceRange(priceRangeValue){
  try{ 
    const priceRange =await HotelModel.find({priceRange: priceRangeValue})
    console.log(priceRange)

  }catch(error){
    throw error
  }
}
// readByPriceRange("$$$$ (61+)")

// Question 9:  Create a function to read all hotels with 4.0 rating. 

async function readByRating(ratingValue){
  try{ 
    const rating =await HotelModel.find({rating: ratingValue})
    return rating

  }catch(error){
    throw error
  }
}

app.get("/hotels/rating/:hotelRating", async (req, res) => {
  try{
    const rating = await readByRating(req.params.hotelRating)
    if(rating.length != 0){
      res.json(rating)
    }else{
      res.status(500).json({error: "not found"})
    }

  }catch(error){
    res.status(500).json({error: "Failed to fetch the hotel rating"})
  }
})
// readByRating(4.0)

// Question 10: Create a function to read a hotel by phone number ("+1299655890")

async function readByPhoneNumber(phoneNumbervalue){
  try{ 
    const phoneNumber =await HotelModel.find({phoneNumber: phoneNumbervalue})
    return phoneNumber

  }catch(error){
    throw error
  }
}

app.get("/hotels/directory/:phoneNumber", async (req, res) => {
  try{
    const phone = await readByPhoneNumber(req.params.phoneNumber)
    if(phone.length != 0){
      res.json(phone)
    }else{
      res.status(404).json({error: "Not found"})
    }

  }catch(error){
    res.status(500).json({error: "Faild to fetch the phone number"})
  }
})
// readByPhoneNumber("+1299655890")

// Question 1:  Take the _id of the hotel from your database which has the name Lake View and update its checkOutTime to 11 AM.


async function updateHotelCheckOut(hotelName , updateCheckOutTime){
  try{
    const updateValue = await HotelModel.findOneAndUpdate({name: hotelName}, updateCheckOutTime, {new: true})
    console.log(updateValue)

  }catch(error){
    console.log("error in updating check out time", error)
  }
}
//updateHotelCheckOut("Lake View", {checkOutTime: "11 Am"})

// Question2: Take the hotel which has the name "Sunset Resort" and update its rating to 4.2. Console the updated hotel.

async function updateHotelRating(hotelId , updatingRating){
  try{
    const updateValue = await HotelModel.findByIdAndUpdate(hotelId, updatingRating , {new: true})

    return updateValue

  }catch(error){
    console.log("error in updating rating", error)
  }
}

app.post("/hotels/:hotelId", async (req, res) => {
  try{
    const hotelUpdate = await updateHotelRating(req.params.hotelId, req.body)

    if(hotelUpdate){
      res.status(200).json({message: "updated successfully", updateData: hotelUpdate})
    }else{
      res.status(500).json({error: "not found."})
    }

  }catch(error){
    res.status(500).json({error: "Failed to fetch data"})
  }
})
// updateHotelRating("Sunset Resort", {rating: 4.2})

// Question 3: Take the hotel which has the phone number "+1299655890" and update its phone number  to "+1997687392".

async function updatePhoneNumber(hotelPhoneNumber, updatingPhoneNumber){
  try{
    const updateValue = await HotelModel.findOneAndUpdate({phoneNumber: hotelPhoneNumber}, updatingPhoneNumber, {new: true})
    console.log(updateValue)

  }catch(error){
    console.log("error in updating phone number", error)
  }
}
// updatePhoneNumber("+1299655890" , {phoneNumber: "+1997687392"})

// Question 1: Take any hotel id from your database and delete the records of that hotel.

async function deleteHotelById(hotelId){
  try{
    const deleteRecords = await HotelModel.findByIdAndDelete(hotelId)
    console.log("this hotel delete successfully...", deleteRecords)

  }catch(error){
    console.log("error in deletion", error)
  }
}

app.delete("/hotels/:hotelId", async (req, res) => {
  try{
    const hotelDataDelete = await deleteHotelById(req.params.hotelId)
    if(hotelDataDelete){
      res.status(200).json({message: "hotel data deleted successfully..", deleteData: hotelDataDelete})

    }
    
  }catch(error){
    res.status(500).json({error: "failed to fetch data"})
  }
  

})
// deleteHotelById("6937a9f905e67e2406c42731")

// Question 2: Take any hotel phone number from your database and delete the records of that hotel.

async function deleteHotelByPhoneNumber(hotelPhoneNumber){
  try{
    const deleteRecords = await HotelModel.findOneAndDelete({phoneNumber:hotelPhoneNumber})
    console.log("this records deleted successfully...", deleteRecords)

  }catch(error){
    console.log("error in deletion", error)
  }
}
// deleteHotelByPhoneNumber("+1234567890")


const PORT = 3000

app.listen(PORT , () => {
  console.log(`Server running on ${PORT}`)
})