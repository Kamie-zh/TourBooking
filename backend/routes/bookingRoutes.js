// backend/routes/bookingRoutes.js
const express = require('express');
const Tour = require('../models/Tour');
const Booking = require('../models/Booking');
const { adminAuth } = require('../middleware/adminAuth');
const { userAuth } = require('../middleware/userAuth');
const nodemailer = require('nodemailer');

const router = express.Router();

/**
 * CẤU HÌNH EMAIL (dùng Gmail demo)
 * Bạn tạo .env:
 * EMAIL_USER=abc@gmail.com
 * EMAIL_PASS=mk_app
 */
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER || 'your_email@gmail.com',
    pass: process.env.EMAIL_PASS || 'your_app_password',
  },
});

/**
 * Helper: gửi email xác nhận booking
 */
const sendBookingEmail = async (booking, tour) => {
  try {
    const mailOptions = {
      from: process.env.EMAIL_USER || 'your_email@gmail.com',
      to: booking.customerEmail,
      subject: `Xác nhận đặt tour: ${tour.name}`,
      html: `
        <h3>Xin chào ${booking.customerName},</h3>
        <p>Bạn đã đặt tour <strong>${tour.name}</strong> thành công.</p>
        <p><strong>Ngày khởi hành:</strong> ${new Date(
          tour.startDate
        ).toLocaleDateString('vi-VN')}</p>
        <p><strong>Số người:</strong> ${booking.numPeople}</p>
        <p><strong>Tổng tiền:</strong> ${booking.totalPrice.toLocaleString(
          'vi-VN'
        )} VNĐ</p>
        <p><strong>Mã đặt chỗ:</strong> ${booking._id}</p>
        <p>Bạn có thể xem lại vé tour và hóa đơn trong mục <strong>Đơn của tôi</strong> trên website.</p>
        <p>Trân trọng,<br/>Hãng du lịch</p>
      `,
    };

    await transporter.sendMail(mailOptions);
  } catch (err) {
    console.error('Lỗi gửi email:', err.message);
  }
};

/**
 * ĐẶT TOUR (User đã đăng nhập)
 * POST /api/bookings
 * Body: { tourId, customerName, customerEmail, customerPhone, numPeople }
 */
router.post('/', userAuth, async (req, res) => {
  try {
    const { tourId, customerName, customerEmail, customerPhone, numPeople } =
      req.body;

    const tour = await Tour.findById(tourId);
    if (!tour) return res.status(404).json({ message: 'Tour không tồn tại' });

    // Tính số người đã BOOKED (không tính canceled)
    const booked = await Booking.aggregate([
      { $match: { tour: tour._id, bookingStatus: 'booked' } },
      { $group: { _id: '$tour', total: { $sum: '$numPeople' } } },
    ]);

    const alreadyBooked = booked.length > 0 ? booked[0].total : 0;
    const remaining = tour.maxGuests - alreadyBooked;

    if (numPeople > remaining) {
      return res.status(400).json({
        message: `Tour chỉ còn ${remaining} chỗ trống`,
      });
    }

    const totalPrice = tour.price * numPeople;

    const booking = await Booking.create({
      tour: tour._id,
      user: req.user._id,
      customerName,
      customerEmail,
      customerPhone,
      numPeople,
      totalPrice,
      bookingStatus: 'booked',
      paymentStatus: 'chua_thanh_toan',
    });

    // Gửi email xác nhận (không block response)
    sendBookingEmail(booking, tour);

    res.status(201).json(booking);
  } catch (err) {
    console.error(err);
    res.status(400).json({ message: err.message });
  }
});

/**
 * USER Xem "Đơn của tôi"
 * GET /api/bookings/my
 */
router.get('/my', userAuth, async (req, res) => {
  try {
    const bookings = await Booking.find({ user: req.user._id })
      .populate('tour')
      .sort({ createdAt: -1 });

    // Có thể thêm field canCancel phía backend cho tiện frontend
    const now = new Date();

    const enriched = bookings.map((b) => {
      const start = new Date(b.tour.startDate);
      const diffMs = start - now;
      const diffDays = diffMs / (1000 * 60 * 60 * 24);
      const canCancel = b.bookingStatus === 'booked' && diffDays >= 7;

      return {
        ...b.toObject(),
        canCancel,
      };
    });

    res.json(enriched);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

/**
 * USER Hủy booking (trước ngày khởi hành 7 ngày)
 * PUT /api/bookings/:id/cancel
 */
router.put('/:id/cancel', userAuth, async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id).populate('tour');
    if (!booking)
      return res.status(404).json({ message: 'Booking không tồn tại' });

    // chỉ chủ booking mới được hủy
    if (booking.user.toString() !== req.user._id.toString()) {
      return res
        .status(403)
        .json({ message: 'Bạn không có quyền hủy booking này.' });
    }

    if (booking.bookingStatus === 'canceled') {
      return res.status(400).json({ message: 'Booking đã bị hủy trước đó.' });
    }

    const now = new Date();
    const start = new Date(booking.tour.startDate);
    const diffMs = start - now;
    const diffDays = diffMs / (1000 * 60 * 60 * 24);

    if (diffDays < 7) {
      return res.status(400).json({
        message:
          'Chỉ được hủy trước ngày khởi hành ít nhất 7 ngày. Vui lòng liên hệ tổng đài để được hỗ trợ.',
      });
    }

    booking.bookingStatus = 'canceled';
    booking.canceledAt = new Date();
    await booking.save();

    res.json(booking);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

/**
 * ADMIN: xem tất cả booking
 * GET /api/bookings
 */
router.get('/', adminAuth, async (req, res) => {
  try {
    const bookings = await Booking.find()
      .populate('tour')
      .populate('user', 'name email')
      .sort({ createdAt: -1 });

    res.json(bookings);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

/**
 * ADMIN: cập nhật trạng thái thanh toán
 * PUT /api/bookings/:id/payment
 * Body: { paymentStatus: 'da_thanh_toan' | 'chua_thanh_toan' }
 */
router.put('/:id/payment', adminAuth, async (req, res) => {
  try {
    const { paymentStatus } = req.body;

    const booking = await Booking.findByIdAndUpdate(
      req.params.id,
      { paymentStatus },
      { new: true }
    )
      .populate('tour')
      .populate('user', 'name email');

    if (!booking)
      return res.status(404).json({ message: 'Booking không tồn tại' });

    res.json(booking);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

/**
 * ADMIN: Thống kê theo tour
 * GET /api/bookings/stats/tour/:tourId
 */
router.get('/stats/tour/:tourId', adminAuth, async (req, res) => {
  try {
    const tourId = req.params.tourId;

    const stats = await Booking.aggregate([
      { $match: { tour: new require('mongoose').Types.ObjectId(tourId) } },
      {
        $group: {
          _id: '$tour',
          totalBookings: { $sum: 1 },
          totalGuests: { $sum: '$numPeople' },
          totalRevenuePaid: {
            $sum: {
              $cond: [
                { $eq: ['$paymentStatus', 'da_thanh_toan'] },
                '$totalPrice',
                0,
              ],
            },
          },
          bookedCount: {
            $sum: {
              $cond: [{ $eq: ['$bookingStatus', 'booked'] }, 1, 0],
            },
          },
          canceledCount: {
            $sum: {
              $cond: [{ $eq: ['$bookingStatus', 'canceled'] }, 1, 0],
            },
          },
        },
      },
    ]);

    res.json(stats[0] || null);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

/**
 * ADMIN: Báo cáo doanh thu tổng hợp
 * GET /api/bookings/stats/revenue?from=YYYY-MM-DD&to=YYYY-MM-DD
 * - Tính trên bookingStatus = booked & paymentStatus = da_thanh_toan
 */
router.get('/stats/revenue', adminAuth, async (req, res) => {
  try {
    const { from, to } = req.query;
    const match = {
      bookingStatus: 'booked',
      paymentStatus: 'da_thanh_toan',
    };

    if (from || to) {
      match.createdAt = {};
      if (from) match.createdAt.$gte = new Date(from);
      if (to) match.createdAt.$lte = new Date(to);
    }

    const result = await Booking.aggregate([
      { $match: match },
      {
        $lookup: {
          from: 'tours',
          localField: 'tour',
          foreignField: '_id',
          as: 'tourInfo',
        },
      },
      { $unwind: '$tourInfo' },
      {
        $group: {
          _id: '$tour',
          tourName: { $first: '$tourInfo.name' },
          totalBookings: { $sum: 1 },
          totalGuests: { $sum: '$numPeople' },
          totalRevenue: { $sum: '$totalPrice' },
        },
      },
      { $sort: { totalRevenue: -1 } },
    ]);

    const totalAll = result.reduce(
      (sum, r) => sum + r.totalRevenue,
      0
    );

    res.json({ totalAll, byTour: result });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
