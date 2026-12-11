export const siteConfig = {
  brandName: 'BuyNow Atelier',
  tagline: 'Thời trang tối giản, chất liệu tự nhiên & phom dáng chuẩn mực',
  apiBaseUrl: (process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api').replace(/\/$/, ''),
  footer: {
    groupName:
      process.env.NEXT_PUBLIC_GROUP_NAME || '[Tên Nhóm - Cấu hình qua NEXT_PUBLIC_GROUP_NAME]',
    members: (
      process.env.NEXT_PUBLIC_GROUP_MEMBERS ||
      '[Thành viên 1 (Cấu hình env)], [Thành viên 2 (Cấu hình env)], [Thành viên 3 (Cấu hình env)]'
    )
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean),
    courseName:
      process.env.NEXT_PUBLIC_COURSE_NAME || '[Tên Môn Học - Cấu hình qua NEXT_PUBLIC_COURSE_NAME]',
    instructorName:
      process.env.NEXT_PUBLIC_INSTRUCTOR_NAME ||
      '[Tên Giảng Viên - Cấu hình qua NEXT_PUBLIC_INSTRUCTOR_NAME]',
    contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL || 'contact-group@example.edu.vn',
    contactPhone: process.env.NEXT_PUBLIC_CONTACT_PHONE || '0123-456-789',
  },
};
