import CaptainModel from '../models/captain.model.js';


export const createCaptain = async ({ name, email, password, color, plate, capacity, vehicleType }) => {
  if (!name || !email || !password || !color || !plate || !capacity || !vehicleType) {
    throw new Error('All fields are required');
  }
  const hashedPassword = await CaptainModel.hashPassword(password);
  const captain = await CaptainModel.create({
    name,
    email,
    password: hashedPassword,
    vehicle: {
      color,
      plate,
      capacity,
      type: vehicleType
    }
  });
  return captain;
};