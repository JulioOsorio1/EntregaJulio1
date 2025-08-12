
import { faker } from '@faker-js/faker';
import bcrypt from 'bcrypt';
import mongoose from 'mongoose';

export async function generateUsers(num = 1) {
    const passwordHash = await bcrypt.hash('coder123', 10); 
    const users = [];

    for (let i = 0; i < num; i++) {
        users.push({
            _id: new mongoose.Types.ObjectId(), 
            first_name: faker.person.firstName(),
            last_name: faker.person.lastName(),
            email: faker.internet.email(), 
            password: passwordHash,
            role: faker.helpers.arrayElement(['user', 'admin']),
            pets: []
        });
    }

    return users;
}

export function generatePets(num = 1) {
    const pets = [];
    for (let i = 0; i < num; i++) {
        pets.push({
            name: faker.person.firstName(),//nombre mascota
            species: faker.animal.type(),
            age: faker.number.int({ min: 1, max: 15 })
        });
    }
    return pets;
}
