import Schedule from "../models/schedule.js"
import { NotFoundError } from "../utils/errors.js"

export const create = async (data) => {
    const result = await Schedule.create(data);
    return result;
}

export const getAll = async (tripId, userId) => {
    const result = await Schedule.find({ user: userId, trip: tripId });

    return result;
}

export const getById = async (scheduleId, userId) => {
    const result = await Schedule.findOne({_id: scheduleId, user: userId});

    if ( !result ){
        throw new NotFoundError("Schedule not found");
    }

    return result;
}

export const updateById = async (scheduleId, userId, data) => {
    const result = await Schedule.findOneAndUpdate(
        {_id: scheduleId, user: userId},
        data,
        { new: true, runValidators: true }
    );

    if ( !result ){
        throw new NotFoundError("Schedule not found");
    }

    return result;
}

export const deleteById = async (scheduleId, userId) => {
    const result = await Schedule.findOneAndDelete({_id: scheduleId, user: userId});

    if ( !result ){
        throw new NotFoundError("Schedule not found");
    }

    return result;
}