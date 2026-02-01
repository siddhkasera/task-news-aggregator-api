const User = require('../models/User');

const getPreferences = async (req, res) => {

    try {
        const user = req.user;

        res.status(200).json({
            preferences: user.preferences
        });
    }catch (error){
        res.status(500).json({error: 'Internal server error'});
    }

};

const updatePreferences = async(req, res) =>{


    try{
        const {preferences} = req.body;
        const user = req.user;

        if(!preferences || !Array.isArray(preferences)){
            return res.status(400).json({message: 'Invalid preferences'});
        }

        const updatedUser = User.updatePreferences(user.id, preferences);

        if(!updatedUser) {
            return res.status(404).json({error: 'User not found'});
        }

        res.status(200).json({
            message: 'Preferences updated successfully',
            preferences: updatedUser.preferences
        });
     }  
     catch(error){
            console.error('Error updating preferences:', error);
            res.status(500).json({error: 'Internal server error'});
        }
    };


    module.exports ={
        getPreferences, updatePreferences
    }