const Ambulance = require('../models/Ambulance');
const getAllAmbulance = async (req, res) => {

    // Sometimes you need to limit this query!
    try {
        const ambulances = await Ambulance.find({}).exec();

        if (!ambulances.length) {
            return res.status(404).json({
                success: false,
                message: "No ambulances found!",
            });
        }
        res.status(200).json({
            success: true,
            data: ambulances,
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({
            success: false,
            message: "Some error occured!",
        });
    }

}
const createAmbulance = async (req, res) => {
    try {
        const { vehicle, availability, driverAssignment } = req.body;
        const newData = new Ambulance({ vehicle, availability, driverAssignment });
        const ambulance = await newData.save()
        res.status(200).json({
            success: true,
            message: "New ambulance data has been added",
            data: ambulance,
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({
            success: false,
            message: "Try to add new data but some error occured!",
        });
    }
}
const deleteAmbulance = async (req, res) => {
    try {
        const id = req.params.id;
        const ambulance = await Ambulance.findByIdAndDelete({ _id: id }).exec();
        if (!ambulance) {
            return res.status(404).json({
                success: false,
                message: "Ambulance not found"
            })
        }

        res.status(200).json({
            success: true,
            message: "Ambulance deleted succesfully",
            data: ambulance
        })

    } catch (error) {
        console.log(error);
        res.status(500).json({
            success: false,
            message: "Try to delete data but some error occured!"
        })
    }
}
const updateAmbulance = async (req, res) => {
    try {
        const id = req.params.id;
        const { vehicle, availability, driverAssignment } = req.body;
        const updatedData = { vehicle, availability, driverAssignment }
        const ambulance = await Ambulance.findByIdAndUpdate({ _id: id }, updatedData, { new: true }).exec();
        if (!ambulance) {
            return res.status(404).json({
                success: false,
                message: "Ambulance not found",
            })
        }

        res.status(200).json({
            success: true,
            message: "The ambulance data has been updated",
            data: ambulance
        })
    } catch (error) {
        console.log(error);
        res.status(500).json({
            success: false,
            message: "Try to update data but some error occured!"
        })
    }
}


module.exports = {
    getAllAmbulance,
    createAmbulance,
    deleteAmbulance,
    updateAmbulance,
};
