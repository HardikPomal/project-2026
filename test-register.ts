import { registerUser } from "./actions/auth";

async function run() {
    const formData = new FormData();
    formData.append("email", "test" + Date.now() + "@example.com");
    formData.append("password", "password123");
    formData.append("fullName", "Test User");

    const result = await registerUser(formData);
    console.log("Result:", result);
}

run();
