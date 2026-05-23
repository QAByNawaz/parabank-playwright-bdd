export const generateUserData = () => {
  const timestamp = Date.now();

  return {
    firstName: "Khan",
    lastName: "Nawaz",
    address: "Mumbai",
    city: "Mumbai",
    state: "Maharashtra",
    zipCode: "400037",
    phone: "9999999999",
    ssn: "123456789",
    username: `user${timestamp}`,
    password: "Password@123"
  };
};