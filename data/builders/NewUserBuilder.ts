import { faker } from "@faker-js/faker";
import {UserData} from "../../interface/UserData";

export class NewUserBuilder {
    private userData: Partial<UserData> ;
    private hasDefaults = false;

    constructor() {
        this.userData = {}
    }

    withDefaults(): NewUserBuilder {
        if (!this.hasDefaults) {
            this.userData = {
                username: faker.internet.username(),
                password: faker.internet.password(),
                email: faker.internet.email(),
                dob: faker.date
                    .birthdate({mode: "year", min: 1990, max: 2010})
                    .toISOString().split('T')[0],
                firstName: faker.person.firstName(),
                lastName: faker.person.lastName(),
                company: faker.company.name(),
                address: faker.location.streetAddress(),
                address2: faker.location.secondaryAddress(),
                country: this.randomCountry(),
                state: faker.location.state(),
                city: faker.location.city(),
                zipcode: faker.location.zipCode(),
                mobile: faker.phone.number().toString(),
                ...this.userData
            };
            this.hasDefaults = true;
        }
        return this;
    }

    withFirstName(firstName: string): NewUserBuilder {
        this.userData.firstName = faker.person.firstName();
        return this;
    }

    withLastName(lastName: string): NewUserBuilder {
        this.userData.lastName = faker.person.lastName();
        return this;
    }

    withEmail(email: string): NewUserBuilder {
        this.userData.email = email;
        return this;
    }

    randomCountry(): string {
        return faker.helpers.arrayElement(['India', 'United States', 'Canada', 'Australia']);
    }

    static random(): NewUserBuilder {
        return new NewUserBuilder().withDefaults();
    }

    admin() {
        return new NewUserBuilder().withDefaults()
            .withFirstName('Admin')
            .withLastName('Automation')
            .withEmail(`admin + ${faker.internet.email}`);
    }

    build() {
        if (!this.userData || Object.keys(this.userData).length === 0) {
            this.withDefaults();
        }
        return this.userData;
    }


}
