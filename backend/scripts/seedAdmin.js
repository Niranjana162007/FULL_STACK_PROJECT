import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from '../models/User.js';
import connectDB from '../config/db.js';

dotenv.config();

const seedAdmin = async () => {
  try {
    await connectDB();

    const existing = await User.findOne({ email: 'admin@complaint.com' });

    if (existing) {
      console.log('ℹ️  Admin already exists — updating password to admin123');
      existing.password = 'admin123';
      await existing.save();
      console.log('✅ Admin password reset successfully');
      console.log('📧 Email:    admin@complaint.com');
      console.log('🔑 Password: admin123');
      process.exit(0);
    }

    await User.create({
      name: 'Admin User',
      email: 'admin@complaint.com',
      phone: '9999999999',
      password: 'admin123',
      role: 'admin'
    });

    console.log('✅ Admin user created successfully');
    console.log('📧 Email:    admin@complaint.com');
    console.log('🔑 Password: admin123');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error.message);
    process.exit(1);
  }
};

seedAdmin();
