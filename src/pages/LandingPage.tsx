import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { Facebook, Instagram, Youtube } from 'lucide-react';

const PublicNavbar = () => {
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const { user } = useAuth();
  
  return (
    <nav className="bg-white shadow-sm">
      <div className="container mx-auto px-4 xl:px-0">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo — EXACT original: logo.png from aparsclassroom.com */}
          <Link to="/">
            <img 
              src="https://aparsclassroom.com/images/logo.png"
              alt="Apars Classroom Logo"
              className="h-10 w-auto"
              onError={(e) => {
                // Fallback if image fails
                (e.target as HTMLImageElement).style.display = 'none';
                (e.target as HTMLImageElement).insertAdjacentHTML(
                  'afterend', 
                  '<span class="text-xl font-bold text-blue-600">ACS</span>'
                );
              }}
            />
          </Link>
          
          {/* Desktop nav links — EXACT order from original */}
          <div className="hidden md:flex items-center space-x-6">
            <Link to="/subjects" 
                  className="text-gray-700 hover:text-blue-500 
                             text-sm font-medium transition-colors">
              কোর্সসমূহ
            </Link>
            <Link to="/about" 
                  className="text-gray-700 hover:text-blue-500 
                             text-sm font-medium transition-colors">
              About Us
            </Link>
            <Link to="/success-stories"
                  className="text-gray-700 hover:text-blue-500 
                             text-sm font-medium transition-colors">
              Success Stories
            </Link>
            <Link to="/contact"
                  className="text-gray-700 hover:text-blue-500 
                             text-sm font-medium transition-colors">
              Contact
            </Link>
          </div>
          
          {/* Right side */}
          <div className="flex items-center gap-4">
            {user ? (
              <Link to="/" 
                    className="text-sm text-blue-600 hover:text-blue-800 
                               font-medium transition-colors">
                Dashboard
              </Link>
            ) : (
              <Link to="/login"
                    className="text-sm font-medium text-white 
                               bg-blue-500 hover:bg-green-500 
                               px-4 py-2 rounded-lg 
                               transition-all duration-200">
                লগইন
              </Link>
            )}
            
            {/* Mobile hamburger */}
            <button
              className="md:hidden text-gray-700 text-sm font-medium"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Open main menu"
            >
              {mobileOpen ? '✕ Close' : '☰ Menu'}
            </button>
          </div>
        </div>
        
        {/* Mobile menu dropdown */}
        {mobileOpen && (
          <div className="md:hidden pb-4 border-t border-gray-100 mt-2">
            {[
              { label: 'কোর্সসমূহ', to: '/subjects' },
              { label: 'About Us', to: '/about' },
              { label: 'Success Stories', to: '/success-stories' },
              { label: 'Contact', to: '/contact' },
            ].map(({ label, to }) => (
              <Link key={to} to={to}
                    onClick={() => setMobileOpen(false)}
                    className="bangla block py-2 text-gray-700 
                               hover:text-blue-500 text-sm 
                               transition-colors">
                {label}
              </Link>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
};

const PublicFooter = () => (
  <footer className="bg-white border-t border-gray-200 py-12">
    <div className="container mx-auto px-10 xl:px-0">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* Column 1 — Logo + Address */}
        <div>
          <a href="/">
            <img 
              src="https://i.postimg.cc/1gVhT9Mr/logo.png"
              alt="apars classroom Logo"
              className="h-12 w-auto mb-4"
              onError={(e) => {
                (e.target as HTMLImageElement).src = 
                  'https://aparsclassroom.com/images/logo.png';
              }}
            />
          </a>
          <address className="not-italic text-gray-600 text-sm 
                              leading-relaxed">
            <p>Flat- B1, House- 364,</p>
            <p>Road 5, Avenue 4,</p>
            <p>Mirpur DOHS, Dhaka-1216</p>
          </address>
          <p className="text-gray-500 text-xs mt-2">
            Trade License Number : TRAD/DNCC/120031/2022
          </p>
          <div className="mt-3 space-y-1">
            <a href="tel:09677005588" 
               className="block text-blue-600 
                          visited:text-purple-600 text-sm 
                          hover:underline">
              +880 96 77 00 55 88
            </a>
            <a href="mailto:support@aparsclassroom.com"
               className="block text-blue-600 
                          visited:text-purple-600 text-sm 
                          hover:underline">
              support@aparsclassroom.com
            </a>
          </div>
        </div>
        
        {/* Column 2 — Find us at */}
        <div>
          <h4 className="font-bold text-gray-800 mb-4">
            Find us at
          </h4>
          <ul className="space-y-4">
            <li>
              <a href="https://facebook.com/nexusedu" target="_blank" 
                 rel="noopener noreferrer"
                 className="flex items-center text-gray-600 hover:text-blue-500 
                            text-sm transition-colors">
                <Facebook size={18} className="mr-2" />
                Facebook
              </a>
            </li>
            <li>
              <a href="https://instagram.com/nexusedu" target="_blank" 
                 rel="noopener noreferrer"
                 className="flex items-center text-gray-600 hover:text-blue-500 
                            text-sm transition-colors">
                <Instagram size={18} className="mr-2" />
                Instagram
              </a>
            </li>
            <li>
              <a href="https://youtube.com/nexusedu" target="_blank" 
                 rel="noopener noreferrer"
                 className="flex items-center text-gray-600 hover:text-blue-500 
                            text-sm transition-colors">
                <Youtube size={18} className="mr-2" />
                YouTube
              </a>
            </li>
          </ul>
        </div>
        
        {/* Column 3 — About */}
        <div>
          <h4 className="font-bold text-gray-800 mb-4">About</h4>
          <ul className="space-y-2">
            <li>
              <Link to="/about"
                    className="text-gray-600 hover:text-blue-500 
                               text-sm transition-colors">
                About Us
              </Link>
            </li>
            <li>
              <a href="https://maps.app.goo.gl/QxrQaeCLqKixtTG9A" 
                 target="_blank"
                 className="text-gray-600 hover:text-blue-500 
                            text-sm transition-colors">
                Location
              </a>
            </li>
            <li>
              <Link to="/privacy"
                    className="text-gray-600 hover:text-blue-500 
                               text-sm transition-colors">
                Privacy
              </Link>
            </li>
            <li>
              <Link to="/terms"
                    className="text-gray-600 hover:text-blue-500 
                               text-sm transition-colors">
                Terms
              </Link>
            </li>
            <li>
              <Link to="/refund-policy"
                    className="text-gray-600 hover:text-blue-500 
                               text-sm transition-colors">
                Return and Refund Policy
              </Link>
            </li>
            <li>
              <Link to="/contact"
                    className="text-gray-600 hover:text-blue-500 
                               text-sm transition-colors">
                Contact Us
              </Link>
            </li>
          </ul>
        </div>
      </div>
      
      {/* Copyright */}
      <div className="mt-8 pt-6 border-t border-gray-100 text-center">
        <p className="text-gray-400 text-xs">
          © 2018-2025 Apar's Classroom All rights reserved.
        </p>
      </div>
    </div>
  </footer>
);

export const LandingPage = () => {
  return (
    <div className="min-h-screen bg-white">
      <PublicNavbar />
      
      <section className="bg-white py-16 md:py-24">
        <div className="container mx-auto px-10 xl:px-0 text-center">
          
          {/* Main headline — EXACT Bangla text from original */}
          <h1 className="bangla text-3xl md:text-5xl font-extrabold 
                         text-gray-900 leading-tight mb-4">
            দেশের<br/>
            শীর্ষস্থানীয় এড-টেক&nbsp; প্ল্যাটফর্ম
          </h1>
          
          {/* Sub-headline */}
          <h2 className="bangla text-xl md:text-2xl font-semibold 
                         text-gray-700 mb-4">
            এখন অনলাইন এবং অফলাইনে !
          </h2>
          
          {/* Description line 1 */}
          <p className="bangla text-gray-600 text-base md:text-lg 
                        max-w-2xl mx-auto mb-2">
            একাডেমিক থেকে শুরু করে এডমিশন পর্যন্ত আমরা আছি তোমার সাথে
          </p>
          
          {/* Description line 2 */}
          <p className="bangla text-gray-500 text-sm md:text-base 
                        max-w-xl mx-auto mb-10">
            এছাড়াও আমাদের রয়েছে বিভিন্ন স্কিল ডেভেলপমেন্ট কোর্স যা
            তোমাকে সহায়তা করবে ক্যারিয়ার গঠনে
          </p>
          
          {/* CTA Buttons — EXACT styling from original */}
          <div className="flex flex-col sm:flex-row gap-4 
                          justify-center items-center">
            <Link to="/subjects"
                  className="bangla bg-blue-500 text-white px-8 py-3 
                             rounded-lg hover:bg-green-500 
                             transition-all duration-200 
                             flex items-center gap-2 text-base font-medium">
              কোর্স গুলো ঘুরে দেখ
              <svg className="w-4 h-4" fill="none" stroke="currentColor" 
                   viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" 
                      strokeWidth={2} d="M13 16l4-4m0 0l-4-4m4 4H7"/>
              </svg>
            </Link>
            
            <Link to="/success-stories"
                  className="bangla border border-gray-300 text-gray-700 
                             px-8 py-3 rounded-lg hover:bg-gray-50 
                             transition-all duration-200 
                             text-base font-medium">
              আমাদের শিক্ষার্থীদের সাফল্য
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-gray-50 py-16">
        <div className="container mx-auto px-10 xl:px-0">
          
          <h2 className="bangla mb-1 text-xl md:text-3xl font-medium 
                         md:font-extrabold leading-tight text-gray-900 
                         text-center">
            এগিয়ে রাখ নিজেকে
          </h2>
          <p className="bangla text-center text-gray-500 text-sm 
                        md:text-base mb-12">
            দেশ সেরা টিচার প্যানেল নিয়ে আমরা আছি তোমাদের সাথে
          </p>
          
          {/* 4-column grid — 2x2 on mobile, 4 columns on desktop */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 
                          max-w-4xl mx-auto">
            
            {/* Feature 1 — HSC Level */}
            <div className="text-center">
              {/* EXACT original icon URL */}
              <img 
                src="https://aparsclassroom.com/images/icons8-school-80.png"
                alt="এইচএসসি লেভেল"
                className="w-16 h-16 md:w-20 md:h-20 mx-auto mb-4"
              />
              <h3 className="bangla text-base font-bold text-gray-800 mb-2">
                এইচএসসি লেভেল
              </h3>
              <p className="bangla text-gray-500 text-xs md:text-sm 
                            leading-relaxed">
                আমাদের রয়েছে ফিজিক্স, কেমিস্ট্রি, ও ম্যাথ এর বিভিন্ন 
                সাইকেল ভিত্তিক কোর্স ও ফাইনাল রিভিশন ব্যাচ, যা তোমার 
                এইচএসসি এর প্রস্তুতি কে দৃঢ় করবে।
              </p>
            </div>
            
            {/* Feature 2 — Admission */}
            <div className="text-center">
              <img 
                src="https://aparsclassroom.com/images/icons8-academic-64.png"
                alt="এডমিশন"
                className="w-12 h-12 md:w-16 md:h-16 mx-auto mb-4"
              />
              <h3 className="bangla text-base font-bold text-gray-800 mb-2">
                এডমিশন
              </h3>
              <p className="bangla text-gray-500 text-xs md:text-sm 
                            leading-relaxed">
                আমাদের রয়েছে ভার্সিটি, ইঞ্জিনিয়ারিং ও মেডিকেল এডমিশন 
                কোর্স যেখানে লাইভ ক্লাস, প্রাকটিস সীট ও ডিসকাশন গ্রুপ 
                এর মাধ্যমে তোমার প্রস্তুতি কে অন্য মাত্রায় নিয়ে যেতে পারো।
              </p>
            </div>
            
            {/* Feature 3 — Offline Exam Batch */}
            <div className="text-center">
              <img 
                src="https://aparsclassroom.com/images/icons8-books-100.png"
                alt="অফলাইন এক্সাম ব্যাচ"
                className="w-16 h-16 md:w-20 md:h-20 mx-auto mb-4"
              />
              <h3 className="bangla text-base font-bold text-gray-800 mb-2">
                অফলাইন এক্সাম ব্যাচ
              </h3>
              <p className="bangla text-gray-500 text-xs md:text-sm 
                            leading-relaxed">
                দেশজুড়ে ১৪ টি ব্রাঞ্চে ভার্সিটি, ইঞ্জিনিয়ারিং, মেডিকেল 
                ও বিভিন্ন ভার্সিটির ভর্তি পরীক্ষার অনুরূপ পরীক্ষা দিয়ে 
                নিজেকে যাচাই করে নাও।
              </p>
            </div>
            
            {/* Feature 4 — Skills */}
            <div className="text-center">
              <img 
                src="https://aparsclassroom.com/images/icons8-skill-100.png"
                alt="স্কিলস"
                className="w-16 h-16 md:w-20 md:h-20 mx-auto mb-4"
              />
              <h3 className="bangla text-base font-bold text-gray-800 mb-2">
                স্কিলস
              </h3>
              <p className="bangla text-gray-500 text-xs md:text-sm 
                            leading-relaxed">
                প্রোগ্রামিং এ ইচ্ছুক? আমাদের রয়েছে বুটক্যাম্প এবং 
                কম্পিটিটিভ প্রোগ্রামিং এর কোর্স।
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="container mx-auto px-10 xl:px-0">
          
          <h2 className="bangla text-xl md:text-3xl font-medium 
                         md:font-extrabold text-center text-gray-900 mb-2">
            জনপ্রিয় কোর্স
          </h2>
          <p className="bangla text-center text-gray-500 mb-12">
            এনরোল কর ঝামেলাবিহীন ভাবে আমাদের সব কোর্স এ
          </p>
          
          {/* 3 course cards — EXACT Tailwind classes from original source */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 
                          max-w-5xl mx-auto">
            
            {/* Card 1 — Achieve Offline Exam Batch */}
            <div className="bg-white rounded-2xl shadow-lg p-6 w-full 
                            hover:scale-[1.02] transition-transform 
                            border border-gray-200">
              <img 
                src="https://aparsclassroom.com/images/Red-Yellow-Modern-Simple-Big-Sale-Promotion-Instagram-Post.png"
                alt="Achieve Batch"
                className="rounded-lg w-full h-[180px] object-cover"
              />
              {/* EXACT badge styling */}
              <span className="inline-block mt-3 bg-purple-100 
                               text-purple-700 text-xs font-semibold 
                               px-3 py-1 rounded-full">
                Offline
              </span>
              <h2 className="bangla text-lg font-bold text-gray-900 
                             mt-2 mb-2">
                Achieve Offline Exam batch
              </h2>
              <p className="bangla text-gray-500 text-sm mb-4 
                            line-clamp-3">
                ACS এর এবার এক্সাম ব্যাচ এমনভাবে ডিজাইন করা হয়েছে 
                যেনো একজন স্টুডেন্ট আমাদের সাথে পড়াশোনা করে সেই 
                আলোকে পর্যাপ্ত সংখ্যক প্র্যাকটিস করতে পারে।
              </p>
              {/* EXACT button styling from original */}
              <Link to="/subjects"
                    className="bg-blue-500 text-white px-4 py-2 
                               rounded-lg hover:bg-green-500 transition-all 
                               flex items-center gap-2 text-sm">
                Join Now
                <svg className="w-4 h-4" fill="none" stroke="currentColor" 
                     viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" 
                        strokeWidth={2} d="M13 16l4-4m0 0l-4-4m4 4H7"/>
                </svg>
              </Link>
            </div>
            
            {/* Card 2 — HSC 2026 FRB */}
            <div className="bg-white rounded-2xl shadow-lg p-6 w-full 
                            hover:scale-[1.02] transition-transform 
                            border border-gray-200">
              <img 
                src="https://i.ibb.co.com/HSfRvdq/ACS-HSC-26-Final-Revision-Batch-all-teacher-1.png"
                alt="ACS FRB 26"
                className="rounded-lg w-full h-[180px] object-cover"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = 
                    'https://i.postimg.cc/BbWRvGQh/ACS-HSC-26-Final-Revision-Batch-all-teacher-1.png';
                }}
              />
              <span className="inline-block mt-3 bg-purple-100 
                               text-purple-700 text-xs font-semibold 
                               px-3 py-1 rounded-full">
                Online
              </span>
              <h2 className="bangla text-lg font-bold text-gray-900 
                             mt-2 mb-2">
                HSC 2026 Final Revision Batch (Full Siyllabus) - FRB
              </h2>
              <p className="bangla text-gray-500 text-sm mb-4 line-clamp-3">
                এই ব্যাচে আমরা ফিজিক্স, কেমিস্ট্রি, ম্যাথ, বায়োলজি, 
                বাংলা, ইংরেজি এবং আইসিটি প্রতি চ্যাপ্টারে ব্যাসিক 
                থেকে শুরু করে CQ~MCQ সহজ সমৃদ্ধ ক্লাস।{' '}
                <span className="text-blue-500">Read more ...</span>
              </p>
              <Link to="/subjects"
                    className="bg-blue-500 text-white px-4 py-2 
                               rounded-lg hover:bg-green-500 transition-all 
                               flex items-center gap-2 text-sm">
                Join Now
                <svg className="w-4 h-4" fill="none" stroke="currentColor" 
                     viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" 
                        strokeWidth={2} d="M13 16l4-4m0 0l-4-4m4 4H7"/>
                </svg>
              </Link>
            </div>
            
            {/* Card 3 — HSC 2027 */}
            <div className="bg-white rounded-2xl shadow-lg p-6 w-full 
                            hover:scale-[1.02] transition-transform 
                            border border-gray-200">
              <img 
                src="https://i.postimg.cc/Y2Wqjz0X/p.jpg"
                alt="HSC 2027"
                className="rounded-lg w-full h-[180px] object-cover"
              />
              <span className="inline-block mt-3 bg-purple-100 
                               text-purple-700 text-xs font-semibold 
                               px-3 py-1 rounded-full">
                Online
              </span>
              <h2 className="bangla text-lg font-bold text-gray-900 
                             mt-2 mb-2">
                HSC 2027 All Academic Cycles
              </h2>
              <p className="bangla text-gray-500 text-sm mb-4 line-clamp-3">
                পদার্থবিজ্ঞান, উচ্চতর গণিত, রসায়ন, জীববিজ্ঞান ও আইসিটি 
                বিষয়গুলোর জন্য পৃথক ব্যাচ রয়েছে। প্রতিটি কোর্সে 
                অধ্যায়ভিত্তিক ক্লাস, ম্যাথ সলভ ও লাইভ ক্লাস।{' '}
                <span className="text-blue-500">Read more ...</span>
              </p>
              <Link to="/subjects"
                    className="bg-blue-500 text-white px-4 py-2 
                               rounded-lg hover:bg-green-500 transition-all 
                               flex items-center gap-2 text-sm">
                Join Now
                <svg className="w-4 h-4" fill="none" stroke="currentColor" 
                     viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" 
                        strokeWidth={2} d="M13 16l4-4m0 0l-4-4m4 4H7"/>
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-gray-50 py-16">
        <div className="container my-4 md:my-24 relative flex flex-col 
                        justify-between h-full w-full px-10 mx-auto 
                        xl:px-0 mt-12">
          
          <h2 className="bangla mb-1 text-xl md:text-3xl font-medium 
                         md:font-extrabold leading-tight text-gray-900 
                         text-center">
            কেন আমরাই সেরা?
          </h2>
          <p className="bangla text-center text-gray-500 mb-12">
            দেখে নাও সারা দেশের স্টুডেন্টরা কেন আমাদেরই বেছে নেয়
          </p>
          
          {/* 5 indigo offset-shadow cards — EXACT from original */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 
                          gap-6 max-w-5xl mx-auto">
            
            {[
              {
                title: 'Academic to Admission',
                body: `Apars Classroom (ASG Shop) boasts a diverse library of courses catering to students across various academic and professional domains. From essential subjects like mathematics, science, and English to advanced skills like competitive programming, the platform ensures there's something for everyone.`,
              },
              {
                title: 'Innovative Features for Better Engagement',
                body: `The platform offers an array of interactive features, including quiz and model tests, live classes, practice sheet and revision recommendations. These features make learning enjoyable and personalized, fostering better engagement and results.`,
              },
              {
                title: 'Flexible Learning Options',
                body: `Understanding the varied needs of students, Apars Classroom provides both live interactive classes and recorded classes. This flexibility allows students to learn at their own pace, ensuring no one is left behind.`,
              },
              {
                title: 'Affordable and Accessible Education',
                body: `Apars Classroom is committed to making high-quality education accessible to all. With competitive pricing, discount opportunities for previous students, and a user-friendly interface, the platform ensures learning is within reach for students from all backgrounds.`,
              },
              {
                title: 'Exam Preparation and Skill Development',
                body: `The platform is a trusted partner for students preparing for board exams and admission. Alongside, hands-on skill development courses empower students with practical knowledge in fields like Japanese language course, Biology drawing course, ICT, competitive programming and web development.`,
              },
            ].map(({ title, body }) => (
              /* EXACT indigo offset-shadow pattern from original HTML */
              <div key={title} className="relative">
                <span className="absolute top-0 left-0 w-full h-full 
                                 mt-1 ml-1 bg-indigo-500 rounded-lg" />
                <div className="relative h-full p-5 bg-white border-2 
                                border-indigo-500 rounded-lg">
                  <div className="flex items-center -mt-1">
                    <h3 className="my-2 ml-3 text-lg font-bold 
                                   text-gray-800">
                      {title}
                    </h3>
                  </div>
                  <hr className="border-b border-gray-200 mb-3" />
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {body}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <PublicFooter />
    </div>
  );
};
