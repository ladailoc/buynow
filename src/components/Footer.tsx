import Link from 'next/link';
import { ArrowUpRight, BookOpen, GraduationCap, Mail, Phone, Users } from 'lucide-react';
import { siteConfig } from '@/config/site';

export function Footer() {
  const { footer } = siteConfig;

  return (
    <footer className="mt-20 border-t border-[#2A2622] bg-[#161412] text-[#E5DFD5]">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:py-16">
        <div className="grid gap-12 md:grid-cols-12">
          {/* Brand & Editorial Navigation */}
          <div className="flex flex-col justify-between md:col-span-4">
            <div>
              <div className="flex items-center gap-3">
                <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center border border-[#D6CFC4]/40 text-[10px] font-semibold tracking-[0.16em] text-[#FAF8F5]">
                  BN
                </span>
                <div>
                  <h3 className="font-display text-2xl font-semibold leading-none tracking-[-0.02em] text-[#FAF8F5]">
                    {siteConfig.brandName}
                  </h3>
                  <span className="mt-1 block text-[9px] font-medium uppercase tracking-[0.28em] text-[#D97706]">
                    ATELIER
                  </span>
                </div>
              </div>
              <p className="mt-5 max-w-xs text-sm leading-relaxed text-[#A8A29E]">
                {siteConfig.tagline}
              </p>
            </div>

            <div className="mt-8 border-t border-[#2A2622] pt-5">
              <span className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-[#A8A29E]">
                Điều hướng nhanh
              </span>
              <nav aria-label="Liên kết chân trang" className="mt-3.5 flex flex-wrap gap-x-5 gap-y-2.5">
                {[
                  { href: '/products', label: 'Sản phẩm' },
                  { href: '/about', label: 'Giới thiệu' },
                  { href: '/cart', label: 'Giỏ hàng' },
                  { href: '/orders/lookup', label: 'Tra cứu đơn hàng' },
                ].map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="inline-flex items-center gap-1 text-xs font-medium tracking-wide text-[#D6CFC4] transition-colors hover:text-[#FAF8F5]"
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight className="h-3 w-3 text-[#8C7A6B]" />
                  </Link>
                ))}
              </nav>
            </div>
          </div>

          {/* Academic & Group Metadata */}
          <div className="border-t border-[#2A2622] pt-6 md:col-span-5 md:border-t-0 md:border-l md:pl-8 md:pt-0">
            <h3 className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#F59E0B]">
              Thông tin học phần &amp; Nhóm
            </h3>
            <dl className="mt-4 divide-y divide-[#2A2622] text-[13.5px]">
              <div className="flex items-start gap-2.5 pb-3">
                <Users className="mt-0.5 h-4 w-4 shrink-0 text-[#A8A29E]" />
                <div>
                  <dt className="inline text-[#A8A29E]">Tên nhóm: </dt>
                  <dd className="inline font-semibold text-[#FAF8F5]">{footer.groupName}</dd>
                </div>
              </div>

              <div className="flex items-start gap-2.5 py-3">
                <BookOpen className="mt-0.5 h-4 w-4 shrink-0 text-[#A8A29E]" />
                <div>
                  <dt className="inline text-[#A8A29E]">Môn học: </dt>
                  <dd className="inline text-[#E5DFD5]">{footer.courseName}</dd>
                </div>
              </div>

              <div className="flex items-start gap-2.5 py-3">
                <GraduationCap className="mt-0.5 h-4 w-4 shrink-0 text-[#A8A29E]" />
                <div>
                  <dt className="inline text-[#A8A29E]">Giảng viên: </dt>
                  <dd className="inline text-[#E5DFD5]">{footer.instructorName}</dd>
                </div>
              </div>

              <div className="flex items-start gap-2.5 py-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#F59E0B]" />
                <div>
                  <dt className="inline text-[#A8A29E]">Email: </dt>
                  <dd className="inline">
                    <a
                      href={`mailto:${footer.contactEmail}`}
                      className="font-medium text-[#FBBF24] hover:text-[#FDE68A] hover:underline break-all"
                    >
                      {footer.contactEmail}
                    </a>
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-2.5 pt-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#F59E0B]" />
                <div>
                  <dt className="inline text-[#A8A29E]">Điện thoại: </dt>
                  <dd className="inline">
                    <a
                      href={`tel:${footer.contactPhone.replace(/\s+/g, '')}`}
                      className="font-medium text-[#FAF8F5] hover:text-[#FBBF24] tabular-nums"
                    >
                      {footer.contactPhone}
                    </a>
                  </dd>
                </div>
              </div>
            </dl>
          </div>

          {/* Group Members */}
          <div className="border-t border-[#2A2622] pt-6 md:col-span-3 md:border-t-0 md:border-l md:pl-8 md:pt-0">
            <h3 className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#F59E0B]">
              Thành viên nhóm
            </h3>
            <ul className="mt-4 divide-y divide-[#2A2622] text-[13.5px] text-[#E5DFD5]">
              {footer.members.map((member, idx) => (
                <li
                  key={`${member}-${idx}`}
                  className="flex items-baseline gap-3 py-3 first:pt-0 last:pb-0"
                >
                  <span className="text-[11px] font-semibold tracking-wider text-[#F59E0B] tabular-nums">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className="leading-snug">{member}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col justify-between gap-2 border-t border-[#2A2622] pt-6 text-xs text-[#A8A29E] sm:flex-row">
          <span>
            © {new Date().getFullYear()} {siteConfig.brandName}. All rights reserved.
          </span>
          <span className="text-[#8C857E]">
            Thông tin nhóm/môn học có thể cấu hình qua biến môi trường NEXT_PUBLIC_*.
          </span>
        </div>
      </div>
    </footer>
  );
}
