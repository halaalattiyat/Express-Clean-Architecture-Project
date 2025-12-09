// services/userService.js
const prisma = require('../prisma/client'); 

const getAllUsers = async () => {
  const users = await prisma.user.findMany({
    select: {
      id: true,
      name: true,
      email: true,
      createdAt: true, //  تاريخ الإنشاء
    },
    orderBy: {
      createdAt: 'desc', // ترتيب حسب الأحدث
    },
  });
  return users;
};

const createUser = async (user) => {
  const newUser = await prisma.user.create({ data: user });
  return newUser;
};

module.exports = {
  getAllUsers, //
  createUser,  //
};