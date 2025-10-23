const AmbulanceUsage = require('../models/AmbulanceUsage');
const getAllAmbulanceUsage = async (req, res) => {

    // Sometimes you need to limit this query!
    try {
        const ambulanceUsages = await AmbulanceUsage.find({}).populate('patient').populate('ambulance').exec();

        if (!ambulanceUsages.length) {
            return res.status(404).json({
                success: false,
                message: "No ambulanceUsages found!",
            });
        }
        res.status(200).json({
            success: true,
            data: ambulanceUsages,
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({
            success: false,
            message: "Some error occured!",
        });
    }

}
const createAmbulanceUsage = async (req, res) => {
    try {
        const { patient, ambulance, pickup, dropoff, time, status } = req.body;
        const newData = { patient, ambulance, pickup, dropoff, time, status };
        const ambulanceUsage = await newData.save()
        res.status(200).json({
            success: true,
            message: "New ambulanceUsage data has been added",
            data: ambulanceUsage,
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({
            success: false,
            message: "Try to add new data but some error occured!",
        });
    }
}
const deleteAmbulanceUsage = async (req, res) => {
    try {
        const id = req.params.id;
        const ambulanceUsage = await AmbulanceUsage.findByIdAndDelete({ _id: id }).exec();
        if (!ambulanceUsage) {
            return res.status(404).json({
                success: false,
                message: "AmbulanceUsage not found"
            })
        }

        res.status(200).json({
            success: true,
            message: "AmbulanceUsage deleted succesfully",
            data: id
        })

    } catch (error) {
        console.log(error);
        res.status(500).json({
            success: false,
            message: "Try to delete data but some error occured!"
        })
    }
}
const updateAmbulanceUsage = async (req, res) => {
    try {
        const id = req.params.id;
        const { patient, ambulance, pickup, dropoff, time, status } = req.body;
        const updatedData = { patient, ambulance, pickup, dropoff, time, status }
        const ambulanceUsage = await AmbulanceUsage.findByIdAndUpdate({ _id: id }, updatedData, { new: true }).exec();
        if (!ambulanceUsage) {
            return res.status(404).json({
                success: false,
                message: "AmbulanceUsage not found",
                data: ambulanceUsage
            })
        }

        res.status(200).json({
            success: true,
            message: "The ambulanceUsage data has been updated"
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
    getAllAmbulanceUsage,
    createAmbulanceUsage,
    deleteAmbulanceUsage,
    updateAmbulanceUsage,
};
